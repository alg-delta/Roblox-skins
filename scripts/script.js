let openModal=document.querySelector(".open-modal");
let closeModal=document.querySelector(".close-modal");
let modalWrapper=document.querySelector(".modal-wrapper");

console.log(openModal);
console.log(closeModal);
console.log(modalWrapper);
openModal.addEventListener("click",function(){
	modalWrapper.style.display="flex";
});
closeModal.addEventListener("click",function(){
	modalWrapper.style.display="none";
});
modalWrapper.addEventListener("click",function(){
	if(event.target===modalWrapper){
	modalWrapper.style.display="none";
	}
});

let tabs=document.querySelectorAll(".tab");
let contents=document.querySelectorAll(".content");
console.log(tabs);
console.log(contents);
for (let tab of tabs){
	tab.addEventListener("click",enjoy);
}
function enjoy(event){
    // console.log(event.target);
	let activeTab=event.target;
	for (let tab of tabs){
		tab.classList.remove("active");
	}
	activeTab.classList.add("active");
	
	let target =activeTab.getAttribute("data-target");
	for (let content of contents){
	content.style.display="none";
	let id=content.getAttribute("data-id");
	if(target===id){
		content.style.display="flex";
	}
	}
}
