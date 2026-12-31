import Images from "@/assets/images/Images";

const Data = [
  {
    name: "Harry Potter Chamber Of Secrets",
    image: Images.harryPotter,
    author: "J.K. Rowling",
    price: 200,
    sales: 77000000,
    releaseDate: "02-07-1998",
    comingSoon: false,
    description:
      "Harry Potter returns to Hogwarts for his second year,\nwhere mysterious attacks begin turning students to stone.\
     With the help of Ron and Hermione, he investigates the legend of the Chamber of Secrets.\
    A dark secret buried within Hogwarts threatens the entire school, and Harry must confront an ancient evil.",
    tags: [{ name: "Fantasy" }, { name: "Adventure" }],
    forYou: true,
  },

  {
    name: "IT",
    image: Images.it,
    author: "Stephen King",
    price: 150,
    sales: 2500000,
    releaseDate: "15-09-1986",
    tags: [{ name: "Horror" }],
    comingSoon: false,
    forYou: true,
  },

  {
    name: "Game of Thrones - A Song of Ice and Fire",
    image: Images.gameOfThrones,
    author: "George R. R. Martin",
    price: 300,
    sales: 90000000,
    releaseDate: "01-08-1996",
    tags: [{ name: "Fantasy" }],
    comingSoon: false,
    forYou: true,
  },

  {
    name: "Salem's Lot",
    image: Images.salemsLot,
    author: "Stephen King",
    price: 90,
    sales: 3000000,
    releaseDate: "17-10-1975",
    tags: [{ name: "Horror" }, { name: "Fiction" }],
    comingSoon: false,
    forYou: true,
  },
];

export default Data;
