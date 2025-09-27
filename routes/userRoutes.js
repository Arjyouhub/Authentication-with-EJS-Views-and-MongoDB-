import express from 'express'
import {signupPage, loginPage,register, homePage, loginUser, adminlog, adminLogin} from './authController.js'
import { isAuth } from '../model/userModel.js'
import {  logoutuser } from './authController.js'


const router = express.Router()
 
router.get('/signup',signupPage)
router.get('/login',loginPage)
router.post('/signup',register)
router.post('/home',loginUser)
router.get('/home',isAuth,homePage)
router.post('/logout',logoutuser)

// admin


router.get('/login/admin', adminlog)
router.post('/login/admin', adminLogin)

router.get('/admin/dashboard',async (req, res) => {

  const db = req.app.locals.db
  const users =  await db.collection('users').find().toArray()
  if (req.session.user.role !== 'admin') return res.redirect('/login/admin');
  res.render('dashboard',{users});
});


export default router


