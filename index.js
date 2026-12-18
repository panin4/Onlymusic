const http = require('http');
const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

http.createServer((req, res) => { res.writeHead(200); res.end('OK'); }).listen(process.env.PORT || 3000);

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates] });

client.on('error', (e) => console.log('Error cliente:', e.message));
client.on('warn', (w) => console.log('Warn:', w));

const commands = [
  new SlashCommandBuilder().setName('play').setDescription('Reproducir musica').addStringOption(o => o.setName('cancion').setDescription('Nombre o link').setRequired(true)),
  new SlashCommandBuilder().setName('skip').setDescription('Saltar cancion'),
  new SlashCommandBuilder().setName('stop').setDescription('Parar musica'),
].map(c => c.toJSON());

client.once('clientReady', async () => {
  console.log('Onlymusic prendido como ' + client.user.tag);
  try {
    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
    await rest.put(Routes.applicationCommands(client.user.id), { body: commands });
    console.log('Comandos registrados');
  } catch (e) {
    console.log('Error comandos:', e.message);
  }
});

client.login(process.env.DISCORD_TOKEN); MTU4MzQ1OTg0OTkyMzE5OTE0OA.GoDhbO.H4p1KeQDYx4tpSL1i2WXRNgM8az63XVJ03Nb7w
