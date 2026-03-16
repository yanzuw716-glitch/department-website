<template>

<div class="admin-page">

  <div class="header">
      <div class="header-left">
          <div class="logo-icon">E</div>
          <div>
              <div class="site-title">VCTC | EKAI</div>
              <div class="site-subtitle">Cockpit & Center Console</div>
          </div>
      </div>

      <div class="header-right">
          <el-input placeholder="搜索" size="small"></el-input>
          <el-icon><User /></el-icon>
          <span>当前用户 | 管理员</span>
      </div>
  </div>

  <div class="main-container">

      <div class="sidebar-left">
          <div class="menu-item level-1">项目管理</div>
          <div class="menu-item level-2">MER31</div>
          <div class="menu-item level-2">MM</div>
          <div class="menu-item level-2">CSP31</div>
      </div>

      <button @click="$router.push('/admin/news')">
新闻管理
</button>
      <div class="content-middle">

<router-view></router-view>

</div>

      <div class="sidebar-right">
          <div class="right-box">
              <div class="box-title">近期任务</div>
              <ul>
                  <li>MM1 KF+BMG</li>
                  <li>CSP31 Platform PF</li>
              </ul>
          </div>
      </div>

  </div>

</div>

</template>

<script>
export default {
  name: "AdminPage"
}
</script>

<style>

.admin-page{
height:100vh;
display:flex;
flex-direction:column;
}

.header{
height:48px;
background:#0078d4;
color:white;
display:flex;
align-items:center;
justify-content:space-between;
padding:0 16px;
}

.main-container{
flex:1;
display:flex;
}

.sidebar-left{
width:260px;
background:white;
border-right:1px solid #ddd;
}

.content-middle{
flex:1;
padding:30px;
}

.sidebar-right{
width:240px;
background:#faf9f8;
}

</style>
