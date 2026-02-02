import express from "express";
import mysql2 from "mysql2/promise";
import { globalPort } from "../config/env.controller.js";
import { connectDB } from "./app.service.js";

export const bootstrab = async () => {
  const app = express();
  app.use(express.json());

  try {
    // //1
    //     await connectDB(`CREATE TABLE products(
    //     pro_id INT PRIMARY KEY AUTO_INCREMENT,
    //     pro_name VARCHAR(200),
    //     pro_price DECIMAL(10, 2),
    //     pro_stock_quantity INT,
    //     pro_suplier_id INT
    //  ) `);
    //     await connectDB(`CREATE TABLE suppliers(
    //     sup_id INT PRIMARY KEY AUTO_INCREMENT,
    //     sup_name VARCHAR(200),
    //     sup_phone VARCHAR(50)
    // )`);
    //     await connectDB(`CREATE TABLE sales(
    //     sal_id INT PRIMARY KEY AUTO_INCREMENT,
    //     sal_quantity_sold INT,
    //     sal_saldate DATE,
    //     sal_pro_id INT
    // )`);
    //     await connectDB(`ALTER TABLE products
    // ADD CONSTRAINT FOREIGN KEY (pro_suplier_id) REFERENCES suppliers(sup_id)  ON DELETE CASCADE ON UPDATE CASCADE`);
    //     await connectDB(`ALTER TABLE sales
    // ADD CONSTRAINT FOREIGN KEY (sal_pro_id) REFERENCES products(pro_id)  ON DELETE CASCADE ON UPDATE CASCADE`);
    // //     //2
    //     await connectDB(`ALTER TABLE products
    // ADD COLUMN pro_category varchar(200)`);
    // //     //3
    //     await connectDB(`ALTER TABLE products
    // DROP COLUMN pro_category`);
    // //     //4
    //     await connectDB(`ALTER TABLE suppliers
    // MODIFY sup_phone varchar(15)`);
    // //     //5
    //     await connectDB(`ALTER TABLE products
    // MODIFY pro_name varchar(200) NOT NULL
    // `);
    // //     //6
    //     await connectDB(
    //       `INSERT INTO suppliers (sup_name ,sup_phone) VALUES ('FreshFoods' , '01001234567')`,
    //     );
    //     await connectDB(`INSERT INTO products (pro_name ,pro_price , pro_stock_quantity ,pro_suplier_id) VALUES ('MILK' , 15.00 , 50, 1) ,
    // ('bread' , 10.00 , 30 , 1),('egges' , 20.00 , 40 , 1)`);
    //     await connectDB(
    //       `INSERT INTO sales(sal_quantity_sold , sal_saldate ,sal_pro_id) VALUES (2,'2025-05-20' , 1)`,
    //     );
    // //     //7
    //     await connectDB(`UPDATE products SET pro_price = 25.00 WHERE pro_id = 3`);
    // //     //8
    //     await connectDB(`DELETE FROM products WHERE pro_id = 3`);
    //   //9
    //  let [productsPrice] =  await connectDB(`SELECT  products.pro_id ,  products.pro_price , products.pro_name , SUM( sales.sal_quantity_sold) as total_sale FROM products join sales on products.pro_id = sales.sal_pro_id  GROUP BY  products.pro_id , products.pro_price , products.pro_name`)
    //  console.log(productsPrice , "productsPrice");

    //  //10
    // let [stockQuantity] =   await connectDB(`SELECT * FROM products WHERE pro_stock_quantity = (SELECT MAX(pro_stock_quantity) FROM products)`)
    //   console.log(stockQuantity, "stockQuantity");
    //  // 11
    // let [selectSupF] = await connectDB(`SELECT * FROM suppliers WHERE sup_name LIKE 'f%'`);
    // console.log(selectSupF);
    // // 12
    // let [notsale] = await connectDB(`SELECT p.pro_name, p.pro_stock_quantity
    //   FROM products p
    //   LEFT JOIN sales s
    //   ON p.pro_id = s.sal_pro_id
    //   WHERE s.sal_pro_id IS NULL
    //   `);
    //   console.log(notsale);
    //13
//     let [total_quantity] = await connectDB(`SELECT 
//   pro_name,
//   SUM(sal_quantity_sold) AS total_quantity
// FROM products 
// JOIN sales
// ON products.pro_id = sales.sal_pro_id
// GROUP BY  pro_name;
// `);
// console.log(total_quantity);


//14
//  await connectDB(`CREATE USER 'store_manager'@'localhost' IDENTIFIED by '123456789';`);
//  await connectDB(`GRANT SELECT, INSERT, UPDATE ON retail_store7.* TO 'store_manager'@'localhost';`);
//  await connectDB(`FLUSH PRIVILEGES;`)

//15
    // await connectDB(`REVOKE UPDATE on retail_store7.* FROM 'store_manager'@'localhost';`);

    //16
    // await connectDB(`GRANT DELETE ON retail_store7.sales TO 'store_manager'@'localhost';`);
  } catch (error) {
    console.log(error);
  }

  app.listen(globalPort, () => {
    console.log(`server is running in port ${globalPort}`);
  });
};
