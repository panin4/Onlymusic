const { Client, GatewayIntentBits, SlashCommandBuilder, REST, Routes } = require('discord.js');
const SpotifyWebApi = require('spotify-web-api-node');

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const DISCORD_CLIENT_ID = process.env.DISCORD_CLIENT_ID;

const spotify = new SpotifyWebApi({ clientId: CLIENT_ID, clientSecret: CLIENT_SECRET });
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates] });

client.once('ready', async () => {
  console.log('Onlymusic prendido como ' + client.user.tag);
  const commands = [
    new SlashCommandBuilder().setName('login').setDescription('Iniciar sesion con Spotify'),
    new SlashCommandBuilder().setName('play').setDescription('Buscar cancion en Spotify').addStringOption(o => o.setName('cancion').setDescription('Nombre de la cancion').setRequired(true)),
  ];
  const rest = new REST({ version: '10' }).setToken(TOKEN);
  await rest.put(Routes.applicationCommands(DISCORD_CLIENT_ID), { body: commands.map(c => c.toJSON()) });
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === 'login') {
    const url = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=code&redirect_uri=http://127.0.0.1:8888/callback&scope=user-read-currently-playing`;
    await interaction.reply({ content: `Inicia sesion aqui, es la pagina oficial de Spotify:\n${url}`, ephemeral: true });
  }
  if (interaction.commandName === 'play') {
    const cancion = interaction.options.getString('cancion');
    const data = await spotify.clientCredentialsGrant();
    spotify.setAccessToken(data.body['access_token']);
    const res = await spotify.searchTracks(cancion);
    const track = res.body.tracks.items[0];
    await interaction.reply(`Encontre: **${track.name}** de ${track.artists[0].name}\n${track.external_urls.spotify}`);
  }
});

client.login(TOKEN);
