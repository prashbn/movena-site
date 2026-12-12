// Shared static markup for the homepage and the legacy-backed Platform page.
export const exerciseDemosMarkup = `<section class="platform-proof__demos" id="exercise-demos" aria-labelledby="exercise-demos-heading">
  <div class="platform-proof__intro">
    <div>
      <span class="platform-proof__label mono">Exercise demos</span>
      <h3 id="exercise-demos-heading">See it before you lift it.</h3>
    </div>
    <p>Our curated library includes hundreds of short demo videos for gym training, yoga and Pilates. Members see the demo and a clear start picture right inside their workout in the Movena app. We’re adding new videos as we refresh the exercise catalogue.</p>
  </div>
  <picture>
    <source type="image/webp"
            srcset="/product-screenshots/movena-exercise-demo-library-1200x600.webp 1200w,
                    /product-screenshots/movena-exercise-demo-library.webp 2400w"
            sizes="(min-width: 1480px) 1392px, (max-width: 666px) calc(100vw - 40px), 94vw">
    <img src="/product-screenshots/movena-exercise-demo-library.jpg"
         width="2400" height="1200" loading="lazy" decoding="async"
         alt="A grid of 32 exercise demo start pictures from the Movena app, including rowing, a sled push, reformer Pilates, mat Pilates and yoga poses.">
  </picture>
</section>`;
