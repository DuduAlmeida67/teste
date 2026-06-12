import React from "react";
import { Text, View, Image, TouchableOpacity } from "react-native";
import { style } from "./styles";
import Logo from "../../assets/image.png";

export default function Login() {
  return (
    <View style={style.container}>
      <View style={style.boxTop}>
        <Image source={Logo} style={style.logo} resizeMode="contain" />
        <Text style={style.text}>Discipulus</Text>
        <Text style={style.tagline}>
          {"Todo dia é uma\noportunidade de aprender"}
        </Text>
      </View>

      <View style={style.boxBottom}>
        <TouchableOpacity style={style.btnLogin} onPress={() => {}}>
          <Text style={style.btnLoginText}>Login</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => {}}>
          <Text style={style.btnRegister}>Cadastrar-se</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}