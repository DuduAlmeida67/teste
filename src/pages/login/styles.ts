import { Dimensions, StyleSheet } from "react-native";
import { themas } from "../../global/themes";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: themas.colors.fundo_claro,
  },
  boxTop: {
    flex: 1.2,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  boxBottom: {
    flex: 1.3,
    width: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 150,
    gap: 14,
  },
  logo: {
    width: 400,
    height: 400,
    marginTop:250,
  },
  text: {
    fontFamily: "Cinzel-Regular",
    fontSize: 55,
    color: "#fff",
  },
  tagline: {
    fontFamily: "Alice-Regular",
    fontSize: 18,
    color: themas.colors.fonte_tag,
    textAlign: "center",
    marginTop: 25,
    lineHeight: 20,
  },
  btnLogin: {
    width: 200,
    height: 58,
    backgroundColor: "#fff",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  btnLoginText: {
    fontFamily: "Alice-Regular",
    fontSize: 20,
    color: "#039490",
  },
  btnRegister: {
    fontFamily: "Alice-Regular",
    fontSize: 20,
    color: "rgba(255,255,255,0.88)",
  },
});