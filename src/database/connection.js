import mysql2 from "mysql2/promise";
import { databaseHost , databaseName , databasePassword  , xampPort ,databaseUser  } from "../../config/env.controller.js";



export const connection = async ()=>{
    
    return await  mysql2.createConnection({
        host : databaseHost,
        port : xampPort,
        user:databaseUser,
        password :databasePassword,
        database : databaseName 
    });

}