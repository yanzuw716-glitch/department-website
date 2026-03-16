const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const app = express()
const PORT = 3000

// 允许跨域
app.use(cors())

// 解析 JSON
app.use(express.json())

// 连接数据库
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "231622",
  database: "ekai"
})

db.connect((err) => {
  if (err) {
    console.log("数据库连接失败", err)
  } else {
    console.log("MySQL连接成功")
  }
})

// 测试接口
app.get("/api/test", (req, res) => {
  res.json({
    message: "server running"
  })
})

// 登录接口
app.post("/api/login", (req, res) => {
  const { username, password } = req.body

  const sql = "SELECT * FROM user WHERE username=? AND password=?"
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      res.json({
        success: false,
        message: "数据库错误"
      })
      return
    }

    if (result.length > 0) {
      res.json({
        success: true,
        message: "登录成功"
      })
    } else {
      res.json({
        success: false,
        message: "账号或密码错误"
      })
    }
  })
})

// 启动后端
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`)
})
