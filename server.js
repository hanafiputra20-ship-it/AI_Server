const express = require("express")
const cors = require("cors")
const OpenAI = require("openai")

const app = express()

app.use(cors())
app.use(express.json())

const deepseek = new OpenAI({
    baseURL: "https://api.deepseek.com",
    apiKey: process.env.DEEPSEEK_API_KEY
})

app.post("/chat", async (req, res) => {

    try {

        const playerMessage = req.body.message

        const completion =
            await deepseek.chat.completions.create({

                model: "deepseek-chat",

                messages: [

                    {
                        role: "system",

                        content: `
                        Kamu adalah NPC summon Roblox.
                        Kamu ramah.
                        Jawab singkat.
                        Jangan toxic.
                        Jangan NSFW.
                        `
                    },

                    {
                        role: "user",
                        content: playerMessage
                    }
                ]
            })

        const reply =
            completion.choices[0].message.content

        res.json({
            reply: reply
        })

    } catch (err) {

        console.log(err)

        res.json({
            reply: "Maaf, aku sedang bingung."
        })
    }
})

app.listen(3000, () => {

    console.log("DEEPSEEK AI RUNNING")
})