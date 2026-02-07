import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { estilosGlobales } from '../styles/Estilos'



export default function ListaScreen() {

    let videojuegos=[
         "Super Mario Bros",
    "Resident Evil 3",
    "Need for Speed",
    "Tetris",
    "Duke Nukem",
    "ARK: Survival Evolved",
    "Sonic the Hedgehog",
    "The Legend of Zelda",
    "God of War",
    "Call of Duty",
    "Grand Theft Auto V",
    "Minecraft",
    "Fortnite",
    "FIFA 23",
    "Pro Evolution Soccer",
    "Mortal Kombat",
    "Street Fighter",
    "Halo",
    "Assassin's Creed",
    "Cyberpunk 2077",
    "Red Dead Redemption 2",
    "The Witcher 3",
    "Skyrim",
    "Dark Souls",
    "Elden Ring",
    "League of Legends",
    "Dota 2",
    "Valorant",
    "Overwatch",
    "Counter-Strike",
    "World of Warcraft",
    "Diablo III",
    "StarCraft",
    "Age of Empires",
    "Clash of Clans",
    "Clash Royale",
    "Among Us",
    "Fall Guys",
    "Pokémon Red",
    "Pokémon Go",
    "Metal Gear Solid",
    "Final Fantasy VII",
    "Crash Bandicoot",
    "Spyro the Dragon",
    "Silent Hill",
    "Left 4 Dead",
    "Battlefield",
    "Far Cry"
    ]

  return (
    <View  style={estilosGlobales.container}>
      <Text>ListaScreen</Text>



      <FlatList
        data={videojuegos}
        renderItem={ ({item}) =>

            <TouchableOpacity style={styles.list}>
                <Text style={styles.txt} >{item}</Text>
            </TouchableOpacity>
            
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
    list:{
        backgroundColor:"#b84ccbff",
        margin: 5,
        height:60,
        width:300,
        borderRadius:20,
        padding:15
    },
    txt:{
        fontSize:20
    }
})