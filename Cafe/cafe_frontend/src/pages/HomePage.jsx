
import React, { useEffect, useRef } from 'react';
// import { Pane } from 'tweakpane';
import '../Styles/HomePage.scss';


import img1 from '../Styles/images/img1.jpg';
import img2 from '../Styles/images/img2.jpg';
import img3 from '../Styles/images/img3.jpg';
import img4 from '../Styles/images/img4.jpg';
import img5 from '../Styles/images/img5.jpg';
import img6 from '../Styles/images/img6.jpg';
import img7 from '../Styles/images/img7.jpg';
import img8 from '../Styles/images/img8.jpg';
import img9 from '../Styles/images/img9.jpg';
import img10 from '../Styles/images/img10.jpg';
import img11 from '../Styles/images/img11.jpg';
import img12 from '../Styles/images/img12.jpg';
import img13 from '../Styles/images/img13.jpg';
import img14 from '../Styles/images/img14.jpg';
import img15 from '../Styles/images/img15.jpg';
import img16 from '../Styles/images/img16.jpg';
import img17 from '../Styles/images/img17.jpg';
import img18 from '../Styles/images/img18.jpg';
import img19 from '../Styles/images/img19.jpg';
import img20 from '../Styles/images/img20.jpg';
import img21 from '../Styles/images/img21.jpg';
import img22 from '../Styles/images/img22.jpg';
import img23 from '../Styles/images/img23.jpg';
import img24 from '../Styles/images/img24.jpg';


const HomePage = () => {
  const paneRef = useRef(null);


  useEffect(() => {
    let density = 5;
    let distance = 0;
    let speed = 10;
    const directions = ['top', 'right', 'bottom', 'left'];
    let isPaused = false;
    const allGridElements = [];
    let intervalId;

    const images = [
      img1, img2, img3, img4, img5, img6, img7, img8,
  img9, img10, img11, img12, img13, img14, img15, img16,
  img17, img18, img19, img20, img21, img22, img23, img24,
    ];

    function preloadImages(srcArray, callback) {
      let loaded = 0;
      srcArray.forEach(src => {
        const img = new Image();
        img.onload = () => {
          loaded++;
          if (loaded === srcArray.length) callback();
        };
        img.src = src;
      });
    }

    function renderWalls() {
      const gridContainer = document.querySelector('.inf-grid-hero-container');
      gridContainer.style.setProperty('--grid-sz', density);
      gridContainer.style.setProperty('--rev-dis', distance);

      allGridElements.length = 0;

      directions.forEach(dir => {
        const parent = document.querySelector(`.${dir}`);
        if (!parent) return;
        parent.innerHTML = '';
        const total = density * density;
        for (let i = 1; i <= total; i++) {
          const div = document.createElement('div');
          div.classList.add(`${dir.charAt(0)}${i}`);
          parent.appendChild(div);
          allGridElements.push(div);
        }
      });

      startImageInterval();
    }

    function startImageInterval() {
      if (intervalId) clearInterval(intervalId);
      let loadedCount = 0;
      let totalElementsToLoad = allGridElements.length;

      intervalId = setInterval(() => {
        if (isPaused) return;
        const unloadedElements = allGridElements.filter(el => !el.classList.contains('loaded'));
        if (unloadedElements.length === 0) return;

        const randomElement = unloadedElements[Math.floor(Math.random() * unloadedElements.length)];
        const randomImage = images[Math.floor(Math.random() * images.length)];
        randomElement.style.background = `url('${randomImage}')`;
        randomElement.classList.add('loaded');
        loadedCount++;

        // randomElement.addEventListener('click', () => {
        //   randomElement.classList.add('selected');
        //   randomElement.parentNode.classList.add('selectedPane');
        //   isPaused = true;
        // });

        if (loadedCount >= totalElementsToLoad) {
          clearInterval(intervalId);
          document.dispatchEvent(new Event('allImagesLoaded'));
        }
      }, speed);
    }

    // function animateDistance(toValue, duration = 600) {
    //   const el = document.querySelector('.inf-grid-hero-container');
    //   const fromValue = distance;
    //   const startTime = performance.now();
    //   function update(currentTime) {
    //     const elapsed = currentTime - startTime;
    //     const progress = Math.min(elapsed / duration, 1);
    //     const eased = 1 - Math.pow(1 - progress, 3);
    //     distance = fromValue + (toValue - fromValue) * eased;
    //     el.style.setProperty('--rev-dis', distance.toFixed(2));
    //     PARAMS.distance = Math.round(distance);
    //     paneRef.current.refresh();
    //     if (progress < 1) requestAnimationFrame(update);
    //   }
    //   requestAnimationFrame(update);
    // }

    // document.getElementById('back-btn').addEventListener('click', () => {
    //   document.querySelector('.selected')?.classList.remove('selected');
    //   document.querySelector('.selectedPane')?.classList.remove('selectedPane');
    //   if (!isPaused) return;
    //   isPaused = false;
    //   startImageInterval();
    // });

    // document.querySelector('.button').addEventListener('click', () => {
    //   const newValue = distance === 100 ? 0 : 100;
    //   animateDistance(newValue, 1000);
    // });

    document.addEventListener('allImagesLoaded', () => {
      document.body.classList.add('all-loaded');
      console.log('All images loaded.');
    });

    const PARAMS = {
      size: density,
      distance: 0,
      speed: speed,
    };

    // const pane = new Pane();
    // paneRef.current = pane;

    // const size = pane.addBinding(PARAMS, 'size', { min: 2, max: 8, step: 1 });
    // size.on('change', ev => {
    //   density = ev.value;
    //   renderWalls();
    // });

    // const dis = pane.addBinding(PARAMS, 'distance', { min: 0, max: 100, step: 1 });
    // dis.on('change', ev => {
    //   distance = ev.value;
    //   document.querySelector('.inf-grid-hero-container').style.setProperty('--rev-dis', distance);
    // });

    // const spd = pane.addBinding(PARAMS, 'speed', { min: 50, max: 400, step: 50 });
    // spd.on('change', ev => {
    //   speed = ev.value;
    //   startImageInterval();
    // });

    preloadImages(images, renderWalls);
  }, []);

  return (
    <div className="cube-wrapper">
    <>
      {/* <div id="back-btn">Back to Gallery</div> */}
      <div className="content">
        
        <h3><span>Welcome To</span> </h3>
        <h2><span>CafeAmore</span></h2>
        {/* <div className="button">Focus</div> */}
      </div>
      <section className="inf-grid-hero-container">
        <div className="right"></div>
        <div className="bottom"></div>
        <div className="left"></div>
        <div className="top"></div>
      </section>
    </>
    </div>
  );
};

export default HomePage;
