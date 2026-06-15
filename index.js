require("dotenv").config();

const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const { WebcastPushConnection } = require("tiktok-live-connector");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

let notified = false;

client.once("clientReady", async () => {
  console.log(`✅ Bot online: ${client.user.tag}`);

  const channel = await client.channels.fetch(process.env.CHANNEL_ID);

  const tiktok = new WebcastPushConnection(process.env.TIKTOK_USERNAME);

  async function connectTikTok() {
    try {
      await tiktok.connect();

      console.log("🔴 TikTok đang live!");

      if (!notified) {
        notified = true;

        const embed = new EmbedBuilder()
          .setTitle("🔴 ĐANG LIVE TIKTOK!")
          .setDescription(`@${process.env.TIKTOK_USERNAME} đang live rồi!\n\nhttps://www.tiktok.com/@${process.env.TIKTOK_USERNAME}/live`)
          .setColor(0xff0050);

        await channel.send({
          content: "@everyone 🔔 Có live mới!",
          embeds: [embed]
        });
      }
    } catch (err) {
      console.log("⚪ Chưa live, sẽ kiểm tra lại sau...");
      notified = false;
    }
  }

  connectTikTok();
  setInterval(connectTikTok, 60 * 1000);
});

client.login(process.env.TOKEN);