import express from 'express'
import bcrypt from 'bcrypt'



const app = express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.set('view engine','ejs')



export const signupPage = async(req,res)=>{
    res.render('signup')
    
}
export const loginPage = (req,res)=>{

    res.render('login')
}
export const homePage =(req,res)=>{
    
    res.render('home') 
}
export const adminlog = (req,res)=>{
    res.render('admin')

}






export const register = async (req,res)=>{
    try{
           const db = req.app.locals.db
         
        const {username,email ,password} = req.body
            
        const existingUser = await db.collection('users').findOne({email})
            
        if(existingUser){

            return res.send('user already exists')
        }
        const hashedPassword = await bcrypt.hash(password,10)

        db.collection('users').insertOne({username,email,role:'user',status:'active',password:hashedPassword})

        res.render('signups')

    }catch(err){
        res.send(err)
    }
}
export const loginUser = async(req,res)=>{
    try{
    const db= req.app.locals.db

    const {email,password} =req.body
 
     const user = await db.collection('users').findOne({email})
     
     if(!user){
       return  res.send('invalid username ')
     } 

     const match= await bcrypt.compare(password,user.password)

     if(!match){
        return res.send('invalid password')
     }
      req.session.user ={
        id:user._id,
        email:user.email
      }

     res.redirect('/home')
     
    }catch(err){
        res.send('error in logging')
    }
}

export const logoutuser = (req,res)=>{
    if(req.session.user){
        req.session.destroy()
        res.clearCookie('connect.sid')
        res.redirect('home')
         

    }
}

export const adminLogin = async(req,res)=>{
try{
   const db =req.app.locals.db

    const {email,password} =req.body
  
    const adminUser =await db.collection('users').findOne({email})

    if(!adminUser){
       return res.send('invalid  username')
    }
    const match = await bcrypt.compare(password,adminUser.password)
    if(!match){

        
        return res.send('invalid username or password')
    }
       req.session.user = {
      id: adminUser._id,
      username: adminUser.username,
      role: adminUser.role
    };

    res.redirect('/admin/dashboard')
    
 
    
}catch(err){
    console.log(err);
    
}

}
