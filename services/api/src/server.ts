import { app } from "./app";
import { env } from "./config/env";
app.listen(env.PORT, () => console.log(`InvestWise API listening at http://localhost:${env.PORT}`));