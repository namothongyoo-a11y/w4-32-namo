import { View,Text,TextInput,TouchableOpacity, StyleSheet } from "react-native";
import { useState,useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Home() {
    const [value, setvalue] = useState("")
    const [animalName,setAnimalName] = useState("")
        //เมื่อเปิดเเอปให้ฟังก์ชัน loadAnimal ทำงาน
    useEffect(() => {
        loadAnimal()
    }, []) 
    

    //สั้งให้บันทึก
  async function saveAnimal(){
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setvalue("")
    }
    //สั่งให้โหลด
    async function loadAnimal(){
        const a = await AsyncStorage.getItem("animal")
    //setAnimalName(a!.toString)
      if(a == ""){
        setAnimalName("ยังไม่ได้บัันทึกค่า")
      }else{
        setAnimalName(a!)
      }
        }

        //สั่งให้ลบ
        async function removeAnimal(){
            await AsyncStorage.removeItem("animal")
            setAnimalName("")
        }

    return(
        <View style = {myStyle.container}>
            {/* แสดงข้อความ */}
            <Text>
                Animal : {animalName}
            </Text>
            {/* กรอกคำ */}
            <TextInput style = {myStyle.input} onChangeText={setvalue} value={value} />
            {/* ปุ่มบันทึก */}
        <TouchableOpacity style = {myStyle.button} onPress={saveAnimal}>
        <Text>บันทึก</Text>
        </TouchableOpacity>
        {/* ปุ่มลบ */}
        <TouchableOpacity style = {myStyle.button} onPress={saveAnimal}>
            <Text>ลบ</Text>
        </TouchableOpacity>
        </View>
    )
}

const myStyle = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"light blue"
    },

    input:{
        borderWidth:1,
        width:"80%"

    },
    button :{
        alignItems:"center",
        marginTop:15,
        width:100,
        borderWidth:1,
        backgroundColor:"pink"
    }
})