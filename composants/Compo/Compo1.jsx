import React, { Component, useState } from 'react'
import { View, Text, TouchableOpacity } from 'react-native'


export function Compo1 ({name, age}) {
   
    const [data, setdata] = useState(30);

    function agePush () {
        setdata(data + 1)
    console.log(data);
    }


    return(
    <View>
        <Text>Le nom est {name} et il a {age} ans</Text>
        <TouchableOpacity onPress={agePush}>
            <Text  style={{ 
                fontSize: 24,
                 backgroundColor: "yellow",
                 padding : 3,
                 borderRadius : 15 }}> Click me </Text>
            <Text style={{ fontSize: 24 }}>{data}</Text>
        </TouchableOpacity>
    </View>
    );
}


