######  ***---------------------------------- BACKENDSETUP -----------------------------------------***



1\. Nodejs should be installed

2\. Install MongoDB

3\. Install MongoDB Shell

4\. Install MongoDB Compass

5\. Install PostMan

6\. --> folder create --> copy location --> open cmd

&nbsp;  --> cd location --> npm init -y



7\. --> For Express --> open vs code --> open terminal --> npm i express



~~~~~~~~~ TO RUN : npm start



8\. --> For nodemon --> open terminal --> npm i nodemon --> go to package.json --> 



&nbsp;              "scripts": {

&nbsp;                   "start":"node index.js",

&nbsp;                   "dev":"nodemon index.js"

&nbsp;               }



~~~~~~~~~ TO RUN : npm run dev (this for after installing nodemon)







######  ***---------------------------------- PACKAGES ------------------------------------------***





* --> For .env --> npm i dotenv



* --> For Mongoose --> npm i mongoose



* --> For bcrypt = npm i bcrypt



* --> For Jsonwebtoken = npm i jsonwebtoken



* --> For Cookie = npm i cookie-parser



* --> For File upload = npm i express-fileupload



* --> For Node Mailer = npm i nodemailer



* --> For RazorPay = npm i razorpay



* --> For cors = npm i cors



**---------------------------------------------------**



**// npm i express nodemon dotenv mongoose jsonwebtoken bcrypt cookie-parser express-fileupload nodemailer cloudinary**



**----------------------------------------------------**





Error: connection was refused by the server \[MONGO DB COMPASS]

--> net start MongoDB



Error: Processing, Please Wait... \[POSTMAN / THUNDERBOLT]

--> its because something is missing in try or catch block, maybe there were empty to perform any task









######  ***----------------------------------- MONGO\_DB ALTAS ---------------------------------------***





1. First create a new project : [https://cloud.mongodb.com/v2#/org/686395989b6a2d192de948aa/projects](----------------------------------- MONGO_DB ALTAS ------------------------------------------)
2. Enter Project Name and create it.
3. Now click create cluster and select free version.
4. Now click create Deployement
5. Store Username and Password : devmalik9953\_db\_user , JBza73t4DNPD0xrm
6. Create Database User
7. Choose a connectiong string method : Select Driver
8. Copy connecting string : [mongodb+srv://devmalik9953\_db\_user:JBza73t4DNPD0xrm@studynotionmernmajor.wbwpkti.mongodb.net/?retryWrites=true\&w=majority\&appName=StudyNotionMERNmajor](----------------------------------- MONGO_DB ALTAS ------------------------------------------) 

Now yet this is not complete connection string, need to replace username and password, where still theres some restrictions on password characters so do it by chatgpt.

***----------------------------------- CLOUDINARY --------------------------------------***
---




1. Firstly go to the cloudinary website and log in to the google account devmalik9953@gmail.com.

2\. In Home -> Dashboard, we can see our CLOUD\_NAME.

3\. Now there only in Dashboard there's a option "Go to API Keys", from there copy API\_KEY and API\_SECRET.

4\. Now write code in cloudinary.js to connect to cloudinary.

5\. Now in index.js, import config and run it.

6\. Now in models... create file File.js

7\. Now in Controllers, define the logic for different uploads

8\. Define Routes

9\. Go to index.js to create middleware of fileupload.



***------------- so above one is local file upload ------------------***



const cloudinary = require("cloudinary").v2;



npm i cloudinary



CLOUD\_NAME = deujrq6nv

API\_KEY = 528729693433425

API\_SECRET = BdbgFg8hsAv6XUgGBFXJExeeF\_0



[https://console.cloudinary.com/app/c-bc52e20a85bde7f9c62548afc5c809/assets/media\_library/homepage](----------------------------------- MONGO_DB ALTAS --------------------------------------)

