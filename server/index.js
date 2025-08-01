require('dotenv').config();
const sequelize = require('./db.js');
const models = require('./models/models.js');
const express = require('express');
const cors = require('cors');
const router = require('./routes/userRouter.js');
const errorHandlingMiddleware = require('./middleware/ErrorHandlingMiddleware.js');
const deviceRouter = require('./routes/deviceRouter.js');
const typeRouter = require('./routes/typeRouter.js');
const brandRouter = require('./routes/brandRouter.js');
const e = require('express');


const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', router);

app.use(errorHandlingMiddleware);


const start = async () => {
    try {
        await sequelize.authenticate()
        await sequelize.sync();
        app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
    } catch (e) {
        console.log(e);
    }
};

start();