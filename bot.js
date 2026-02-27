const mineflayer = require('mineflayer')

function createBot() {

  const bot = mineflayer.createBot({
    host: 'anarchy_serverr.aternos.me', // your server
    port: 44250,                       // your port
    username: 'Technoblade',           // offline username
    version: '1.21.4'
  })

  console.log("Starting bot...")

  bot.on('login', () => {
    console.log("Bot logged in.")
  })

  bot.on('spawn', () => {
    console.log("Bot spawned.")

    // Anti-AFK: Jump every 30 seconds
    setInterval(() => {
      if (!bot.entity) return

      bot.setControlState('jump', true)
      setTimeout(() => {
        bot.setControlState('jump', false)
      }, 500)

    }, 30000)

    // Rotate head every 10 seconds
    setInterval(() => {
      if (!bot.entity) return

      const yaw = Math.random() * Math.PI * 2
      const pitch = (Math.random() - 0.5) * Math.PI / 2
      bot.look(yaw, pitch, true)

    }, 10000)
  })

  bot.on('death', () => {
    console.log("Bot died. Respawning...")
    bot.emit('respawn')
  })

  bot.on('kicked', (reason) => {
    console.log("Bot was kicked:", reason)
  })

  bot.on('error', (err) => {
    console.log("Error:", err)
  })

  bot.on('end', () => {
    console.log("Disconnected. Reconnecting in 5 seconds...")
    setTimeout(createBot, 5000)
  })
}

createBot()