<template>

<div class="login-overlay">

<div class="login-box">

<h2>Admin Login</h2>

<div class="input-group">
<input v-model="username" placeholder="Username">
</div>

<div class="input-group">
<input v-model="password" type="password" placeholder="Password">
</div>

<div class="btn-area">

<button class="login-btn" @click="login">
Login
</button>

<button class="close-btn" @click="$emit('close')">
Cancel
</button>

</div>

</div>

</div>

</template>

<script>
import axios from "axios"
import { ElMessage } from 'element-plus'
export default {

  name:"LoginPage",

  data(){
    return{
      username:"",
      password:""
    }
  },

  methods: {

    login() {

      axios.post("/api/login", {
        username: this.username,
        password: this.password
      })
      .then(res => {

        console.log(res.data)

        if (res.data.success) {

ElMessage.success("登录成功")

  sessionStorage.setItem("token","123")

  this.$router.push("/admin")

} else {

  alert("账号或密码错误")

}

      })
      .catch(err => {
        console.log(err)
      })

    }

  }

}
</script>

<style>

.login-overlay{

position:fixed;
top:0;
left:0;
right:0;
bottom:0;

background:rgba(0,0,0,0.4);

display:flex;
align-items:center;
justify-content:center;

z-index:1000;

}

.login-box{

width:340px;
background:white;

padding:40px;

border-radius:8px;

box-shadow:0 10px 30px rgba(0,0,0,0.2);

text-align:center;

}

.login-box h2{

margin-bottom:25px;
color:#0078d4;

}

.input-group{

margin-bottom:15px;

}

.input-group input{

width:100%;
padding:10px;

border:1px solid #ccc;

border-radius:4px;

font-size:14px;

}

.input-group input:focus{

outline:none;
border-color:#0078d4;

}

.btn-area{

margin-top:20px;

display:flex;
gap:10px;

}

.login-btn{

flex:1;

background:#0078d4;

color:white;

border:none;

padding:10px;

border-radius:4px;

cursor:pointer;

}

.login-btn:hover{

background:#0066b4;

}

.close-btn{

flex:1;

background:#eee;

border:none;

padding:10px;

border-radius:4px;

cursor:pointer;

}

.close-btn:hover{

background:#ddd;

}

</style>
