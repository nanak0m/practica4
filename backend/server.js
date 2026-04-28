const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const productos = [
  {
    id: 1,
    marca: "Zadig & Voltaire",
    nombre: "Rock Clutch Olive Green",
    precio: 6690,
    imagenFront: "https://cdn-images.farfetch-contents.com/31/89/53/50/31895350_61875477_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/31/89/53/50/31895350_61875576_1000.jpg"
  },
  {
    id: 2,
    marca: "Tory Burch",
    nombre: "Kira Mini Black",
    precio: 8066,
    imagenFront: "https://cdn-images.farfetch-contents.com/26/69/46/03/26694603_56404943_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/26/69/46/03/26694603_56404940_1000.jpg"
  },
  {
    id: 3,
    marca: "Zadig & Voltaire",
    nombre: "Rock Clutch Dark Red",
    precio: 9880,
    imagenFront: "https://cdn-images.farfetch-contents.com/30/54/48/93/30544893_61061936_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/30/54/48/93/30544893_61049284_1000.jpg"
  },
  {
    id: 4,
    marca: "Coach",
    nombre: "Tabby 20 Shoulder Bag White",
    precio: 9275,
    imagenFront: "https://cdn-images.farfetch-contents.com/26/37/16/69/26371669_56060841_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/26/37/16/69/26371669_56060842_1000.jpg"
  },
  {
    id: 5,
    marca: "Miu Miu",
    nombre: "Tote de Crochet",
    precio: 40500,
    imagenFront: "https://cdn-images.farfetch-contents.com/29/58/09/97/29580997_58822016_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/29/58/09/97/29580997_58822030_1000.jpg"
  },
  {
    id: 6,
    marca: "Coach",
    nombre: "Tote 27 Kisslock",
    precio: 16413,
    imagenFront: "https://cdn-images.farfetch-contents.com/34/91/33/42/34913342_66463159_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/34/91/33/42/34913342_66457662_1000.jpg"
  },
  {
    id: 7,
    marca: "Marc Jacobs",
    nombre: "The Tote Mediana",
    precio: 3992,
    imagenFront: "https://cdn-images.farfetch-contents.com/19/36/55/56/19365556_46769894_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/19/36/55/56/19365556_46769893_1000.jpg"
  },
  {
    id: 8,
    marca: "Longchamp",
    nombre: "Tote Le Pliage Mediana",
    precio: 3429,
    imagenFront: "https://cdn-images.farfetch-contents.com/18/40/36/44/18403644_63499135_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/18/40/36/44/18403644_63428957_1000.jpg"
  },
  {
    id: 9,
    marca: "Kurt Geiger London",
    nombre: "Kensington Mini Detalles de Cristal",
    precio: 5509,
    imagenFront: "https://cdn-images.farfetch-contents.com/19/94/82/28/19948228_44862546_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/19/94/82/28/19948228_44862549_1000.jpg"
  },
  {
    id: 10,
    marca: "Saint Laurent",
    nombre: "Bolsa de mano con motivo chevron",
    precio: 27403,
    imagenFront: "https://cdn-images.farfetch-contents.com/32/43/88/07/32438807_62653580_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/32/43/88/07/32438807_62619391_1000.jpg"
  },
  {
    id: 11,
    marca: "Coach",
    nombre: "Tote 34 Brooklyn",
    precio: 7953,
    imagenFront: "https://cdn-images.farfetch-contents.com/34/91/25/16/34912516_66661814_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/34/91/25/16/34912516_66829592_1000.jpg"
  },
  {
    id: 12,
    marca: "Valentino Garavani",
    nombre: "Bolsa Rockstud",
    precio: 22800,
    imagenFront: "https://cdn-images.farfetch-contents.com/17/78/19/47/17781947_39167261_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/17/78/19/47/17781947_39167251_1000.jpg"
  },
  {
    id: 13,
    marca: "Jacquemus",
    nombre: "Bolsa Bambino con Correa de Cadena",
    precio: 23609,
    imagenFront: "https://cdn-images.farfetch-contents.com/32/42/60/19/32426019_65682648_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/32/42/60/19/32426019_65756209_1000.jpg"
  },
  {
    id: 14,
    marca: "Saint Laurent",
    nombre: "Cartera Uptown de Piel",
    precio: 15971,
    imagenFront: "https://cdn-images.farfetch-contents.com/16/32/06/83/16320683_55413785_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/16/32/06/83/16320683_55426086_1000.jpg"
  },
  {
    id: 15,
    marca: "Karl Lagerfeld",
    nombre: "Tote Rue St-Guillaume Mediana",
    precio: 3231,
    precioOriginal: 3831,
    descuento: 15, 
    imagenFront: "https://cdn-images.farfetch-contents.com/26/17/81/43/26178143_61545086_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/26/17/81/43/26178143_61545034_1000.jpg"
  },
  {
    id: 16,
    marca: "Tory Burch",
    nombre: "Tote Romy",
    precio: 12770,
    imagenFront: "https://cdn-images.farfetch-contents.com/27/45/90/98/27459098_57230464_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/27/45/90/98/27459098_57230465_1000.jpg"
  },
  {
    id: 17,
    marca: "Stella McCartney",
    nombre: "Tote Falabella Mini",
    precio: 18112,
    imagenFront: "https://cdn-images.farfetch-contents.com/17/99/42/72/17994272_40586533_1000.jpg",
    imagenBack: "https://cdn-images.farfetch-contents.com/17/99/42/72/17994272_40587765_1000.jpg"
  }
];

app.get("/products", (req, res) => {
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 4;

  let start = (page - 1) * limit;
  let end = start + limit;

  res.json({
    page,
    totalPages: Math.ceil(productos.length / limit),
    data: productos.slice(start, end)
  });
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));