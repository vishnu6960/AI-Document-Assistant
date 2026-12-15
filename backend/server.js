const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
    res.send("backend is running")
})


app.post('/ask-ai', async(req, res) => {
    try{
        const {question} = req.body

        if(!question){
            return res.status(400).json({
                error: "question is required"
            })
        }

        const response = await fetch("http://localhost:11434/api/generate",
            {
                method: "POST",
                headers: {"Content-Type" : "application/json"},
                body:JSON.stringify({
                    model: "qwen2.5:1.5b",
                    prompt: question,
                    stream: false
                })
            }
        )

        const data = await response.json()

        res.json({
            question: question,
            answer: data.response
        })
    }
    catch(error){
        console.log("AI Error", error)

        res.status(500).json({
            error: "Failed to generate AI response"
        })
    }
})


const PORT = 5000

app.listen(PORT, () => {
    console.log(`The app is running on port ${5000}`)
})