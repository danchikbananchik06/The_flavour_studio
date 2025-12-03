<template>
  <section id="menu" class="menu-section">
    <div class="menu-content">
      <h1>Menu</h1>
      <div class="menu-container">
        <div>
          <h2>Food</h2>        
          <ul>
            <h3>Antipasti</h3>
                <li>
                    Bruschetta al Pomodoro
                    <span class="description">Grilled bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil.</span>
                </li>
                <li>
                    Calamari Fritti
                    <span class="description">Crispy fried squid served with lemon wedges and marinara sauce.</span>
                </li>
                <li>
                    Caprese Salad
                    <span class="description">Fresh mozzarella, ripe tomatoes, basil, drizzled with balsamic glaze and olive oil.</span>
                </li>
          </ul>
          <ul>
            <h3>Primi</h3>
            <li>
                Spaghetti Carbonara
                <span class="description">Classic pasta tossed with pancetta, eggs, Pecorino Romano, and black pepper.</span>
            </li>
            <li>
                Lasagna alla Bolognese
                <span class="description">Layers of pasta, rich meat ragù, béchamel sauce, and Parmesan baked to perfection.</span>
            </li>
            <li>
                Risotto ai Funghi
                <span class="description">Creamy Arborio rice cooked with seasonal mushrooms, garlic, and fresh herbs.</span>
            </li>
            <li>
                Margherita Pizza
                <span class="description">Thin crust pizza topped with tomato sauce, fresh mozzarella, and basil leaves.</span>
            </li>
            </ul>

            <ul>
            <h3>Contorni</h3>
            <li>
                Garlic Rosemary Potatoes
                <span class="description">Oven-roasted potatoes with garlic and rosemary.</span>
            </li>
            <li>
                Sautéed Spinach with Garlic
                <span class="description">Fresh spinach lightly sautéed with olive oil and garlic.</span>
            </li>
            </ul>

            <ul>
            <h3>Dolci</h3>
            <li>
                Tiramisu
                <span class="description">Classic coffee-flavored dessert layered with mascarpone cream and cocoa.</span>
            </li>
            <li>
                Panna Cotta al Limoncello
                <span class="description">Creamy lemon-infused panna cotta served with a berry compote.</span>
            </li>
            <li>
                Gelato Assortito
                <span class="description">Selection of house-made gelato in seasonal flavors.</span>
            </li>
            </ul>
        </div>
        <div>
          <h2>Beverages</h2>
            <ul>
            <h3>Vini</h3>
            <li>
                Chianti Classico
                <span class="description">Classic Italian red wine, pairs beautifully with pasta and red sauces.</span>
            </li>
            <li>
                Barolo
                <span class="description">Full-bodied red wine with rich flavors, perfect for hearty dishes.</span>
            </li>
            <li>
                Pinot Grigio
                <span class="description">Light and crisp white wine, great with seafood and lighter pasta.</span>
            </li>
            <li>
                Prosecco
                <span class="description">Sparkling Italian wine, ideal for celebrations or a refreshing start.</span>
            </li>
            <li>
                Nero d’Avola
                <span class="description">Sicilian red with bold fruit flavors, excellent with grilled meats.</span>
            </li>
            </ul>

            <ul>
            <h3>Alcolici</h3>
            <li>
                Negroni
                <span class="description">Gin, Campari, and sweet vermouth cocktail, Italy’s iconic aperitif.</span>
            </li>
            <li>
                Aperol Spritz
                <span class="description">Refreshing blend of Aperol, Prosecco, and soda water with an orange slice.</span>
            </li>
            <li>
                Limoncello Spritz
                <span class="description">Zesty and sweet cocktail made with Limoncello and sparkling water.</span>
            </li>
            <li>
                Amaretto Sour
                <span class="description">Rich almond-flavored liqueur shaken with lemon juice and simple syrup.</span>
            </li>
            <li>
                Italian Red Vermouth
                <span class="description">Served chilled or on the rocks, perfect as an aperitif.</span>
            </li>
            </ul>

            <ul>
            <h3>Non-Alcolici</h3>
            <li>
                Espresso
                <span class="description">Strong, authentic Italian coffee.</span>
            </li>
            <li>
                Cappuccino
                <span class="description">Espresso with steamed milk and frothed milk topping.</span>
            </li>
            <li>
                San Pellegrino Sparkling Water
                <span class="description">Classic Italian mineral water with natural carbonation.</span>
            </li>
            <li>
                Italian Soda
                <span class="description">Sparkling water infused with flavors such as blood orange, lemon, or raspberry.</span>
            </li>
            <li>
                Fresh Lemonade
                <span class="description">Made with fresh lemons, sweetened lightly for a refreshing taste.</span>
            </li>
            <li>
                Arnold Palmer
                <span class="description">Half iced tea, half lemonade – a refreshing non-alcoholic classic.</span>
            </li>
            </ul>

        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.menu-section {
  background-color: #e2a55f;
  color: #5b2d0e;
  padding: 5rem 2rem;
}
.menu-content {
  max-width: 900px;
  margin: auto;
  text-align: center;
}
.menu-container {
  display: flex;
  justify-content: space-between; 
  flex-wrap: wrap;
  gap: 3rem;
  margin-top: 2rem;
}

.menu-container > div {
  flex: 1 1 45%;
  text-align: left;
}

.menu-content h1 {
  font-size: 3rem; 
  margin-bottom: 2rem;
}

.menu-container h2 {
  font-size: 2.5rem; 
  margin-bottom: 1.5rem;
}

.menu-container h3 {
  font-size: 1.8rem; 
  margin-bottom: 1rem;
}

.menu-container ul {
  list-style: none;
  padding: 0;
}
.menu-container li {
  font-size: 1.3rem; 
  margin-bottom: 0.5rem;
}
.menu-container li .description {
  font-size: 1rem;
  font-weight: normal;
  display: block; 
  margin-top: 0.2rem;
  color: #5b2d0e;
}
</style>
