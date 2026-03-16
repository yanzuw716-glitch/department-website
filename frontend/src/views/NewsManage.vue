<template>

<div class="page">

<h2>新闻管理</h2>

<div class="editor">

<input v-model="title" placeholder="新闻标题">

<textarea v-model="content" placeholder="新闻内容"></textarea>

<button @click="addNews">
发布新闻
</button>

</div>

<hr>

<h3>已发布新闻</h3>

<div v-for="(item,index) in newsList" :key="index" class="news-card">

<h4>{{item.title}}</h4>

<p>{{item.content}}</p>

<button @click="deleteNews(index)">
删除
</button>

</div>

</div>

</template>

<script>

export default{

name:"NewsManagePage",

data(){

return{

title:"",
content:"",

newsList:[

{title:"EKAI部门门户上线",content:"这是第一条新闻"}

]

}

},

methods:{

addNews(){

if(!this.title || !this.content){

alert("请填写完整")

return

}

this.newsList.push({

title:this.title,
content:this.content

})

this.title=""
this.content=""

},

deleteNews(index){

this.newsList.splice(index,1)

}

}

}

</script>

<style>

.page{
padding:40px;
}

.editor{
display:flex;
flex-direction:column;
gap:10px;
width:400px;
}

textarea{
height:120px;
}

.news-card{

border:1px solid #ddd;
padding:15px;
margin-top:10px;
width:500px;

}

</style>