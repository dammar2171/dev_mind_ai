import dotenv from 'dotenv';

dotenv.config();

interface configuration{
  port:number,
  host:string,
  database_url:string,
}
const config:configuration={
  port:Number(process.env.PORT) || 5000,
  host:process.env.HOST || " ",
  database_url:process.env.DATABASE_URL || " ",
}

export default config;