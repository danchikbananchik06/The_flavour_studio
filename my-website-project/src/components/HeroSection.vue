<template>
  <section class="hero" role="banner">
    <img src="/my-website-project/src/assets/hero-cook.jpg" alt="Hero Image" class="hero-img" />
    <div class="hero-overlay"></div>
    <div class="hero-inner">
      <div class="hero-text">
        <h1>The flavour studio</h1>
        <p>Savor the Tradition of Italian Cooking</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "HeroSection",
};
</script>

<style scoped>
.hero {
  position: relative;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover; 
  z-index: 0;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(11,10,9,0.45), rgba(11,10,9,0.55));
  z-index: 1;
}

.hero-inner {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  padding: 2rem;
  display: flex;
  justify-content: flex-start;
}

.hero-text {
  color: white;
  max-width: 680px;
}

.hero-text h1 {
  font-size: clamp(2rem, 5vw, 3.2rem);
  margin: 0 0 0.5rem 0;
}

.hero-text p {
  font-size: clamp(1rem, 2vw, 1.15rem);
  margin-bottom: 1.25rem;
}

@media (max-width: 880px) {
  .hero-inner { justify-content: center; }
  .hero-text { text-align: center; }
  .hero { padding: 2rem 1rem; min-height: calc(70vh); }
}
</style>
