<template>
  <section class="gallery">
    <div class="gallery-container">
      <div class="gallery-item">
        <img src="/my-website-project/src/assets/pizza1.jpg" alt="Pizza" />
        <p>Pizza</p>
      </div>
      <div class="gallery-item">
        <img src="/my-website-project/src/assets/dessert.jpg" alt="Dolci" />
        <p>Dolci</p>
      </div>
      <div class="gallery-item">
        <img src="/my-website-project/src/assets/pasta.jpg" alt="Pasta" />
        <p>Pasta</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gallery {
  background-color: #754524;
  padding: 4rem 2rem;
}
.gallery-container {
  display: flex;
  justify-content: center;
  gap: 2rem;
  flex-wrap: wrap;
}
.gallery-item {
  text-align: center;
}
.gallery-item img {
  width: 220px;
  height: 220px;
  border-radius: 10px;
  object-fit: cover;
}
.gallery-item p {
  margin-top: 0.5rem;
  color: #fff;
}
</style>
