<template>

<div class="home">

<header class="home-header">

<div class="logo">
VCTC | EKAI
</div>

<nav>

<button @click="showLogin = true">
Admin Login
</button>
<button @click="testAPI">
测试后端接口
</button>
<Login v-if="showLogin" @close="showLogin=false" />

</nav>

</header>

<main class="home-main">

<h1>EKAI Department Portal</h1>

<p>
Cockpit & Center Console Knowledge Platform
</p>

<div class="card-area">

<div class="card">
<h3>项目管理</h3>
<p>查看项目文档</p>
</div>

<div class="card">
<h3>知识库</h3>
<p>查看技术资料</p>
</div>

<div class="card">
<h3>团队建设</h3>
<p>团队相关信息</p>
</div>

</div>

</main>

</div>

</template>

<script>
import axios from "axios"
import Login from "./Login.vue"

export default {

name:"HomePage",
methods: {
  testAPI() {
    axios.get("http://localhost:3000/api/test")
      .then(res => {
        console.log(res.data)
      })
      .catch(err => {
        console.log(err)
      })
  }
},
components:{
Login
},

data(){
return{
showLogin:false
}
}

}

</script>

<style>

.home-header{
height:60px;
background:#0078d4;
color:white;
display:flex;
align-items:center;
justify-content:space-between;
padding:0 30px;
}

.home-main{
padding:80px;
text-align:center;
}

.card-area{
margin-top:40px;
display:flex;
justify-content:center;
gap:30px;
}

.card{
width:200px;
padding:30px;
background:white;
border:1px solid #ddd;
border-radius:6px;
}

</style>