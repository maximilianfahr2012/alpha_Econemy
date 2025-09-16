// Overlay Menü
const menuToggle = document.getElementById("menu-toggle");
const overlay = document.getElementById("overlay");
menuToggle.addEventListener("click", () => {
  overlay.style.width = overlay.style.width === "100%" ? "0" : "100%";
});
document.querySelectorAll(".overlay a").forEach(link => {
  link.addEventListener("click", () => overlay.style.width = "0");
});

// Scroll Animation
window.addEventListener("scroll", () => {
  const elems = document.querySelectorAll(".product-box,.hero");
  elems.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 50){
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});
document.querySelectorAll(".product-box,.hero").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(50px)";
  el.style.transition = "all 0.6s ease-out";
});

// 3D Modell Popup
const modelPopup = document.getElementById("model-popup");
const closeModel = document.getElementById("close-model");
const modelContainer = document.getElementById("model-container");
const productBoxes = document.querySelectorAll(".product-box");
let scene, camera, renderer, model;

productBoxes.forEach(box => {
  box.addEventListener("click", () => {
    modelPopup.style.display = "flex";
    const modelPath = box.getAttribute("data-model");
    load3DModel(modelPath);
  });
});

closeModel.addEventListener("click", () => {
  modelPopup.style.display = "none";
  if(renderer){ renderer.dispose(); model=null; }
});
window.addEventListener("click", (e) => {
  if(e.target === modelPopup){
    modelPopup.style.display = "none";
    if(renderer){ renderer.dispose(); model=null; }
  }
});

// Three.js Laden
function load3DModel(path){
  modelContainer.innerHTML = "";
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, 600/400, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setSize(600, 400);
  modelContainer.appendChild(renderer.domElement);
  const light = new THREE.DirectionalLight(0xffffff,1);
  light.position.set(10,10,10);
  scene.add(light);
  const loader = new THREE.GLTFLoader();
  loader.load(path, function(gltf){
    model = gltf.scene;
    scene.add(model);
    model.position.set(0,0,0);
    animate();
  });
  camera.position.z = 5;
}

function animate(){
  requestAnimationFrame(animate);
  if(model) model.rotation.y += 0.01;
  renderer.render(scene,camera);
}

// Farbwahl
document.querySelectorAll(".color-picker button").forEach(btn => {
  btn.addEventListener("click", () => {
    if(model) model.traverse(child => {
      if(child.isMesh) child.material.color.set(btn.dataset.color);
    });
  });
});
