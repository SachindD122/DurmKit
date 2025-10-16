let ele1 = document.querySelector("#a");
let ele2 = document.querySelector('#s');
let ele3 = document.querySelector('#d');
let ele4 = document.querySelector('#f');
let ele5 = document.querySelector('#g');
let ele6 = document.querySelector('#h');
let ele7 = document.querySelector('#j');
let ele8 = document.querySelector('#k');
let ele9 = document.querySelector('#l');
let list = [ele1, ele2, ele3, ele4, ele5, ele6, ele7, ele8, ele9];

document.addEventListener('keydown', (e) => {
   list.forEach(cb => cb.classList.remove('a'));
   if (e.key == 'a' || e.key == "A") {
      let a = new Audio("dance-clap-241408.mp3");
      a.play();
      ele1.classList.add('a');
   }
   else if (e.key == 's' || e.key == 'S') {
      let b = new Audio("kathetroid-hat-96057.mp3")
      b.play();
      ele2.classList.add('a');

   }
   else if (e.key == 'd' || e.key == "D") {
      let c = new Audio('tekk-kick-298401.mp3');
      c.play();
      ele3.classList.add('a');

   }
   else if (e.key == 'F' || e.key == 'f') {
      let d = new Audio('open-hat-snake-100639.mp3');
      d.play();
      ele4.classList.add('a');

   }
   else if (e.key == 'g' || e.key == 'G') {
      let e = new Audio('boom-356126.mp3');
      e.play();
      ele5.classList.add('a');

   }
   else if (e.key == 'h') {
      let f = new Audio('long-ride-cymbal-2-36337.mp3');
      f.play();
      ele6.classList.add('a');

   }
   else if (e.key == 'j') {
      let g = new Audio('tr808-snare-drum-241403.mp3');
      g.play();
      ele7.classList.add('a');

   }
   else if (e.key == 'k') {
      let h = new Audio('fx-percussion-huge-cinematic-tom-hit-283585.mp3');
      h.play();
      ele8.classList.add('a');

   }
   else if (e.key == 'l') {
      let n = new Audio('13-golpes-casco-98954.mp3');
      n.play();
      ele9.classList.add('a');

   }
}
)



document.addEventListener('click', (e) => {
   list.forEach(cb => cb.classList.remove('a'));
   if (e.key == 'a' || e.key == "A") {
      let a = new Audio("dance-clap-241408.mp3");
      a.play();
      ele1.classList.add('a');
   }
   else if (e.key == 's' || e.key == 'S') {
      let b = new Audio("kathetroid-hat-96057.mp3")
      b.play();
      ele2.classList.add('a');

   }
   else if (e.key == 'd' || e.key == "D") {
      let c = new Audio('tekk-kick-298401.mp3');
      c.play();
      ele3.classList.add('a');

   }
   else if (e.key == 'F' || e.key == 'f') {
      let d = new Audio('open-hat-snake-100639.mp3');
      d.play();
      ele4.classList.add('a');

   }
   else if (e.key == 'g' || e.key == 'G') {
      let e = new Audio('boom-356126.mp3');
      e.play();
      ele5.classList.add('a');

   }
   else if (e.key == 'h') {
      let f = new Audio('long-ride-cymbal-2-36337.mp3');
      f.play();
      ele6.classList.add('a');

   }
   else if (e.key == 'j') {
      let g = new Audio('tr808-snare-drum-241403.mp3');
      g.play();
      ele7.classList.add('a');

   }
   else if (e.key == 'k') {
      let h = new Audio('fx-percussion-huge-cinematic-tom-hit-283585.mp3');
      h.play();
      ele8.classList.add('a');

   }
   else if (e.key == 'l') {
      let n = new Audio('13-golpes-casco-98954.mp3');
      n.play();
      ele9.classList.add('a');

   }
}
)