import React, { useEffect } from "react";

const Hearts = () => {
  useEffect(() => {
    const brd = document.createElement("DIV");
    brd.style.cssText =
      "position:fixed; top:0; left:0; width:100%; height:100%; pointer-events:none; overflow:hidden;";
    document.body.appendChild(brd);

    const duration = 4000;
    const speed = 0.8;
    let hearts = [];

    function generateHeart(x, y, xBound, xStart, scale) {
      const heart = document.createElement("DIV");
      heart.setAttribute("class", "heart");
      brd.appendChild(heart);

      heart.time = duration;
      heart.x = x;
      heart.y = y;
      heart.bound = xBound;
      heart.direction = xStart;
      heart.scale = scale;

      heart.style.left = heart.x + "px";
      heart.style.top = heart.y + "px";
      heart.style.transform = `scale(${scale}) rotate(-45deg)`;

      hearts.push(heart);
    }

    const genInterval = setInterval(() => {
      const startX = Math.random() * window.innerWidth;
      const startY = window.innerHeight + 150;
      const direction = 1 - Math.round(Math.random()) * 2;
      const scale = Math.random() * 0.5 + 0.3;
      const bound = 40 + Math.random() * 40;

      generateHeart(startX, startY, bound, direction, scale);
    }, 300);

    let animationFrame;
    const update = () => {
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.time -= 16;
        h.y -= speed * 2;
        h.x += Math.sin(h.y / h.bound) * 1.5;

        h.style.top = h.y + "px";
        h.style.left = h.x + "px";
        h.style.opacity = h.time / duration;

        if (h.time <= 0 || h.y < -50) {
          if (h.parentNode) brd.removeChild(h);
          hearts.splice(i, 1);
        }
      }
      animationFrame = requestAnimationFrame(update);
    };
    update();

    return () => {
      clearInterval(genInterval);
      cancelAnimationFrame(animationFrame);
      if (document.body.contains(brd)) document.body.removeChild(brd);
    };
  }, []);

  return <div />;
};

export default Hearts;
