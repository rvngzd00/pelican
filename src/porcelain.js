import {
  WebGLRenderer, Scene, OrthographicCamera, BufferGeometry, Float32BufferAttribute,
  Mesh, ShaderMaterial, Texture, SRGBColorSpace, MathUtils
} from 'three'

// Photograph projected onto a relief. Each mound is (x,y,width,height,depth)
// in local plate coordinates. The ceramic profile continues under the lip.
const relief = {
  eggs:[[-.26,-.23,.33,.32,.28],[.28,.22,.34,.33,.29],[-.34,.32,.31,.3,.15],[.29,-.34,.28,.22,.09]],
  cakes:[[-.23,.23,.33,.35,.26],[.31,.16,.29,.32,.25],[-.04,-.32,.37,.31,.23],[0,.05,.22,.20,.17]],
  octopus:[[-.31,-.1,.24,.34,.18],[.32,.12,.28,.33,.16],[0,.30,.31,.22,.14],[.1,-.28,.36,.19,.19]]
}
function top(x,y,r,kind){
  const rim = .092 * MathUtils.smoothstep(r,.68,.96)
  if (r>.79) return rim
  const raised = relief[kind].reduce((z,[cx,cy,w,h,height])=>
    z + height * Math.exp(-1.35*(((x-cx)/w)**2+((y-cy)/h)**2)),0)
  return rim + (1-MathUtils.smoothstep(r,.58,.79)) * (raised+.012*Math.sin(22*x)*Math.cos(29*y))
}

function dish(kind){
  const coordinates=[],uv=[],faces=[], bands=88, segments=192
  const profile = Array.from({length:bands+1},(_,i)=>[i*.986/bands,null])
  profile.push([.993,.09],[.998,.084],[1,.074],[.993,.059],[.96,.046],[.68,-.039],[.54,-.06],[.53,-.093],[.50,-.093],[.49,-.06],[0,-.045])
  profile.forEach(([r,z],ring)=>{
    for(let i=0;i<segments;i++){
      const angle=Math.PI*2*i/segments
      const x=r*Math.cos(angle),y=r*Math.sin(angle)
      coordinates.push(x,y,z??top(x,y,r,kind))
      uv.push(.5+.5*x,.5+.5*y)
      if(!ring) continue
      const a=ring*segments+i,b=ring*segments+(i+1)%segments
      faces.push(a-segments,a,b,b,b-segments,a-segments)
    }
  })
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(coordinates,3))
  geometry.setAttribute('uv',new Float32BufferAttribute(uv,2))
  geometry.setIndex(faces)
  geometry.computeVertexNormals()
  return geometry
}

export function mount(canvas){
  const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
  const scene=new Scene(), camera=new OrthographicCamera(-1.04,1.04,1.04,-1.04,.1,10)
  camera.position.z=4
  const material=new ShaderMaterial({
    uniforms:{photo:{value:null}},
    vertexShader:`
    varying vec2 coord;
    varying vec3 n;
    void main() {
      coord = uv;
      n = normalMatrix * normal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
    }`,
    fragmentShader:`
    varying vec2 coord;
    varying vec3 n;
    uniform sampler2D photo;
    void main(){
      vec3 normal = normalize(n);
      vec3 light = normalize(vec3(-.6,.72,1.));
      float side = smoothstep(.489,.496,length(coord - .5));
      vec3 c = mix(texture2D(photo,coord,-.48).rgb,vec3(.86,.82,.71),side);
      float diffuse = max(dot(light,normal),0.);
      float gloss = pow(max(dot(normal,normalize(light+vec3(0.,0.,1.))),0.),44.);
      c = c * (.86 + .21 * diffuse) + vec3(.047 * gloss);
      c *= 1. - side*.46*(1.-diffuse);
      gl_FragColor = vec4(c,1.);
      #include <colorspace_fragment>
    }`
  })
  let model, frame=0, visible=false, lost=false, last=0, mode=0
  let requestId=0
  let tx=0,ty=0,spin=0,scroll=0
  function draw(now){
    frame=0
    if(!model || lost || !visible || document.hidden) return
    const dt=Math.min(.05,(now-last)/1000)
    last=now
    const goal=[ty*.16+scroll*.14+mode*.42,tx*.19-mode*.14,spin-tx*.035+scroll*.08]
    const rot=model.rotation
    let moving=false
    for (const [i,key] of ['x','y','z'].entries()){
      rot[key]=MathUtils.damp(rot[key],goal[i],7.5,dt)
      if(Math.abs(goal[i]-rot[key])>.0008)moving=true
    }
    renderer.render(scene,camera)
    canvas.dataset.ready='true'
    if(moving) request()
  }
  function request(){if(!frame && visible && !lost && !document.hidden) frame=requestAnimationFrame(draw)}
  function resize(){
    const w=canvas.clientWidth
    const pixels=Math.min(1440,Math.round(w*Math.min(devicePixelRatio,w<480?1.5:2)))
    if(canvas.width!==pixels||canvas.height!==pixels)renderer.setSize(pixels,pixels,false)
    request()
  }
  function position(){
    const rect=canvas.getBoundingClientRect()
    scroll=MathUtils.clamp(-rect.top/rect.height,0,1)
    request()
  }
  function paused(event){event.preventDefault();lost=true;delete canvas.dataset.ready}
  function restored(){lost=false;resize()}
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)position()})
  const ro=new ResizeObserver(resize)
  io.observe(canvas);ro.observe(canvas)
  window.addEventListener('scroll',position,{passive:true})
  document.addEventListener('visibilitychange',request)
  canvas.addEventListener('webglcontextlost',paused)
  canvas.addEventListener('webglcontextrestored',restored)
  return {
    async show(image,kind,dir){
      // A srcset image reports density-adjusted dimensions. Decode the chosen
      // URL at its native pixel size for WebGL texture allocation.
      const id=++requestId
      const native=new Image()
      native.src=image.currentSrc||image.src
      try{await native.decode()}catch{if(id===requestId)delete canvas.dataset.ready;return}
      if(id!==requestId)return
      if(model){scene.remove(model);model.geometry.dispose();material.uniforms.photo.value.dispose()}
      const texture=new Texture(native)
      texture.colorSpace=SRGBColorSpace
      texture.needsUpdate=true
      material.uniforms.photo.value=texture
      model=new Mesh(dish(kind),material)
      tx=ty=0
      model.rotation.set(.18,-.16,-dir*.48)
      scene.add(model)
      resize()
    },
    tilt(x,y){tx=x;ty=y;request()},
    turn(on){mode=on?1:0;spin=on?-.62:0;request()},
    dispose(){
      requestId++;io.disconnect();ro.disconnect()
      window.removeEventListener('scroll',position)
      document.removeEventListener('visibilitychange',request)
      canvas.removeEventListener('webglcontextlost',paused)
      canvas.removeEventListener('webglcontextrestored',restored)
      cancelAnimationFrame(frame)
      model?.geometry.dispose(); material.uniforms.photo.value?.dispose()
      material.dispose();renderer.dispose()
      delete canvas.dataset.ready
    }
  }
}
