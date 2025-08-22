window.onload = function () {
    // 什么是补间动画
    gsap.to(".box", { rotation: 1227, x: 300, duration: 2 });

    gsap.from(".purple", { rotation: 1360, x: 200, duration: 2 });

    gsap.fromTo(".green", { x: -50 }, { rotation: 1200, x: 100, duration: 2 });

    // 什么是时间线
    /**
     *  时间轴是一种补间动画的容器。
     * 它是一种终极的序列工具，可以让你将动画放置在你想要的时间位置上，
     * 并通过如下的方法轻松控制整个序列：pause()（暂停）, play()（播放）, progress()（进度）, reverse()（反向）, timeScale()（时间缩放），等等。
     */

    const tl = gsap.timeline();

    tl.to(".box1", { duration: 2, x: 100, opacity: 0.5 })
        .to(".purple1", { duration: 1, x: 100 }, "-=1") // 提前 1s 触发
        .to(".green1", { duration: 2, x: 100 }, "+=1"); // 提后 1s 触发

    const dom = document.querySelector('#pause')
    dom.addEventListener("click", e => {
        tl.pause()
    })
    document.querySelector('#resume').addEventListener("click", function (e) {
        tl.resume();
    })
};
