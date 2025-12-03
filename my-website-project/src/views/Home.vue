<template>
  <div class="home">
    <Navbar />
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

    <section class="about" id="about">
      <div class="about-wrapper">
        <div class="about-left">
          <h2>About us</h2>
          <p>
            Ready to enjoy an authentic Italian dining experience? Reserve your
            table today and join us for a wonderful meal made with seasonal
            ingredients. Whether it’s our wood-fired pizzas or a classic pasta
            dish, The Flavour Studio is every gourmand’s retreat for great food
            and great company.
          </p>
          <router-link to="/reservation" class="btn-primary">Book a table now</router-link>
        </div>
        <div class="about-right">
          <img src="/my-website-project/src/assets/restaurant-view.jpg" alt="Restaurant view" />
        </div>
      </div>
    </section>

    <section class="takeaway" id="takeaway">
      <div class="takeaway-content">
        <div class="takeaway-left">
          <img src="/my-website-project/src/assets/pizza.jpg" alt="Pizza" />
        </div>
        <div class="takeaway-right">
          <h2>Order take-away</h2>
          <p>
            Craving The Flavour Studio but prefer to enjoy from home? Order your
            Italian classics online with just a few clicks. Comfort food made
            with love — simple, convenient, and just delicious.
          </p>
          <router-link to="/order" class="btn-primary">Order now</router-link>
        </div>
      </div>
    </section>

    <MenuSection />
    <GallerySection />
    <Footer />
  </div>
</template>

<script>
import Navbar from '../components/Navbar.vue'
import HeroSection from '../components/HeroSection.vue'
import MenuSection from '../components/MenuSection.vue'
import GallerySection from '../components/GallerySection.vue'
import Footer from '../components/Footer.vue'

export default {
  name: 'Home',
  components: { Navbar, HeroSection, MenuSection, GallerySection, Footer }
}
</script>

<style scoped>
:root {
  --nav-height: 72px;
  --accent: #ffb84d;
  --dark: #5b2d0e;
}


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
  justify-content: center;
  text-align: center; 
}

.hero-text {
  color: white;
  max-width: 680px;
  margin: 0 auto;    
}

.hero-text h1 {
  font-size: clamp(2.5rem, 6vw, 4rem);
  margin: 0 0 0.5rem 0;
}

.hero-text p {
  font-size: clamp(1.25rem, 2.5vw, 1.5rem);
  margin-bottom: 1.5rem;
}

.btn-primary {
  position: relative;
  display: inline-block;
  background: linear-gradient(135deg, #ffb84d, #ffcc70);
  color: #F3E9DC;
  text-shadow: 0 0 3px rgba(0,0,0,0.35);
  border: none;
  font-weight: 700;
  padding: 0.9rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
  transition: all 0.35s ease;
  font-size: 1.1rem;
  letter-spacing: 0.5px;
  overflow: hidden;
}

.btn-primary:hover {
  transform: translateY(-3px) scale(1.08);
  box-shadow: 0 12px 25px rgba(0,0,0,0.3);
  filter: none;
}

.btn-ghost {
  background: rgba(255,255,255,0.1);
  color: #fff;
  border: 2px solid rgba(255,255,255,0.3);
  padding: 0.7rem 1.4rem;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  background: rgba(255,255,255,0.25);
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 6px 15px rgba(0,0,0,0.2);
}

@media (max-width: 880px) {
  .hero-inner { justify-content: center; }
  .hero-text { text-align: center; }
  .hero { padding: 2rem 1rem; min-height: calc(70vh); }
}

.about {
  padding: 5rem 2rem;
  background-color: #754524;
}

.about-wrapper {
  max-width: 1100px;
  margin: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
}

.about-left {
  flex: 1;
}

.about-right {
  flex: 1;
}

.about-right img {
  width: 100%;
  border-radius: 10px;
   box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.about h2 {
  color: #F3E9DC;
  font-size: 40px;
  margin-bottom: 1rem;
  opacity: 1;
}

.about p {
  line-height: 1.6;
  margin-bottom: 1rem;
  color: #F3E9DC;
  font-size: 20px;
  opacity: 1;
}

.about button {
  background: linear-gradient(135deg, #ffb84d, #ffcc70);
  color: var(--dark);
  border: none;
  font-weight: 700;
  padding: 0.9rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
  transition: all 0.35s ease;
  font-size: 1.1rem;
}

.about button:hover {
  transform: translateY(-3px) scale(1.08);
  box-shadow: 0 12px 25px rgba(0,0,0,0.3);
  filter: brightness(1.15);
}

.takeaway {
  padding: 5rem 2rem;
  background-color: #754524;
}

.takeaway-content {
  max-width: 1100px;
  margin: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2rem;
}

.takeaway-left,
.takeaway-right {
  flex: 1;
}

.takeaway-left img {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
}

.takeaway h2 {
  color: #F3E9DC;
  margin-bottom: 1rem;
  font-size: 40px;
  opacity: 1;
}

.takeaway p {
  line-height: 1.6;
  margin-bottom: 1rem;
  color: #F3E9DC;
  font-size: 20px;
  opacity: 1;
}

.takeaway button {
  background: linear-gradient(135deg, #ffb84d, #ffcc70);
  color: var(--dark);
  border: none;
  font-weight: 700;
  padding: 0.9rem 2rem;
  border-radius: 12px;
  cursor: pointer;
  box-shadow: 0 6px 15px rgba(0,0,0,0.25);
  transition: all 0.35s ease;
  font-size: 1.1rem;
}

.takeaway button:hover {
  transform: translateY(-3px) scale(1.08);
  box-shadow: 0 12px 25px rgba(0,0,0,0.3);
  filter: brightness(1.15);
}

</style>
