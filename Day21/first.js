// // create a element


// function attach(content){
//     const element = document.createElement('li');
//     element.innerHTML=content;

//     const element2 = document.createElement('li');
//     element2.innerHTML=content+"v2.0";
    
//     const parent = document.getElementById("root")
//     // parent.appendChild(element);
//     parent.append(element,element2)
// }

// attach("ts")
// attach("dev")




                                                // create a text node 
                                                
// const parent =document.getElementById("root");

// const element =document.createTextNode("hello dev patel");

// parent.append(element);

                                               
                                                 // create attribute node means id ,class,

// const element =document.createAttribute("id");
// element.value ="first";

                                                   // access to first list

// const curr_list=document.querySelector('li');
// curr_list.setAttributeNode(element);

                                                   // access to any child

// const parent =document.getElementById("root");
// parent.children[1].setAttributeNode(element);


                                                  //  access to attribute of element

//     const element=document.getElementById("root");
//  console.log(element.getAttribute("class"));

//                                              //  create your own attribute
// element.setAttribute("custom","20");

//                                              // update your attribute
// element.setAttribute("custom","dev")

//                                              // remove attribute
// element.removeAttribute("custom");





                                                        // add nodes to the DOM

// const parent =document.getElementById("root");

// const element =document.createElement("li");
// element.innerHTML="TS";


              // TS pela aatach thay
// parent.prepend(element);
//  parent.append(element)   //last ma aad

//  const child2=parent.children[1];
//  parent.insertBefore(element,child2);
// parent.replaceChild(element,child2);


                       //    list tag ni pela div tag add karavu hoy tox
                    //    koi pan element ne koi pan jagayaye add karava mate

// const parent =document.getElementById("root")
// const element =document.createElement("div");
// element.innerHTML="hello coder army";

// parent.insertAdjacentElement("beforebegin",element);

// parent.insertAdjacentElement("afterend",element);


// parent.insertAdjacentElement("afterbegin",element);






// delelte element

// parent.removeChild(Node);
// const parent =document.querySelector("li");