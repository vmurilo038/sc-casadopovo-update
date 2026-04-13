import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Alert,
  Image,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Linking,
} from "react-native";
import Constants from "expo-constants";
import { useSelector, useDispatch } from "react-redux";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

import camaraActions from "../store/ducks/camaraDuck";
import vereadoresActions from "../store/ducks/vereadoresDuck";
import ouvidoriaActions from "../store/ducks/ouvidoriaDuck";
import { colors, strings, esicURL } from "../config/Constants";
import MenuItem from "../components/MenuItem";
import CustomActivityIndicator from "../components/CustomActivityIndicator";
import globalStyles from "./globalStyles";

export default function MainMenuScreen({ navigation }) {
  const camara = useSelector((state) => state.camara.data);
  const ouvidoria = useSelector((state) => state.ouvidoria.data);
  const loading = useSelector((state) => state.camara.loading);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(camaraActions.fetchCamara());
    dispatch(vereadoresActions.fetchVereadores());
    dispatch(ouvidoriaActions.fetchOuvidoria());
  }, []);

  return loading ? (
    <CustomActivityIndicator />
  ) : (
    <ImageBackground
      source={require("../../assets/background_image.png")}
      style={{ flex: 1 }}
    >
      <LinearGradient
        style={{ flex: 1 }}
        colors={[colors.primary + "EE", colors.darkPrimary + "EE"]}
        start={{ x: 0, y: 1 }}
        end={{ x: 1, y: 1 }}
      >
        <View
          style={{
            flexDirection: "row",
            width: "100%",
            height: 60,
            backgroundColor: colors.primary,
            alignItems: "center",
            justifyContent: "space-between",
            paddingHorizontal: 15,
            elevation: 4,
          }}
        >
          <TouchableOpacity
            onPress={() => {
              Linking.openURL(esicURL);
            }}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="md-information-circle" size={30} color="#FFF" />
            <Text
              style={{
                ...globalStyles.text,
                textAlign: "left",
                marginLeft: 10,
                color: "#FFF",
              }}
            >
              e-SIC
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              Linking.openURL(
                "https://cmcaucaia.gdic.com.br/modulo/ouvidoria/login/1215590",
              );
            }}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons name="ios-chatbubbles" size={30} color="#FFF" />
            <Text
              style={{
                ...globalStyles.text,
                textAlign: "left",
                marginLeft: 10,
                color: "#FFF",
              }}
            >
              Ouvidoria
            </Text>
          </TouchableOpacity>

          {/* <TouchableOpacity
						onPress={() => { navigation.navigate('EsicScreen') }}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center'
						}}
					>
						<Ionicons name="md-information-circle" size={30} color="#FFF" />
						<Text
							style={{ ...globalStyles.text, textAlign: 'left', marginLeft: 10, color: '#FFF' }}
						>e-SIC</Text>
					</TouchableOpacity>
					<TouchableOpacity
						onPress={() => { navigation.navigate('OuvidoriaScreen', { title: ouvidoria.title?.rendered }) }}
						style={{
							flexDirection: 'row',
							alignItems: 'center',
							justifyContent: 'center'
						}}
					>
						<Ionicons name="ios-chatbubbles" size={30} color="#FFF" />
						<Text
							style={{ ...globalStyles.text, textAlign: 'left', marginLeft: 10, color: '#FFF' }}
						>Ouvidoria</Text>
					</TouchableOpacity> */}
        </View>

        <ScrollView>
          <View style={{ display: "flex", alignItems: "center" }}>
            <Image
              source={require(`../../assets/splash.png`)}
              //resizeMode={"contain"}
              style={{
                width: 180,
                height: 100,
                marginTop: 20,
                marginBottom: 10,
              }}
            />
            <Text
              style={{
                fontFamily: "Montserrat_400Regular",
                color: "#FFF",
                fontSize: 18,
                textAlign: "center",
              }}
            >
              {"CÂMARA MUNICIPAL DE"}
            </Text>
            <Text
              style={{
                fontFamily: "Montserrat_600SemiBold_Italic",
                color: "#FFF",
                fontSize: 21,
                marginTop: -2,
                textAlign: "center",
              }}
            >
              {"CAUCAIA"}
            </Text>
            <View style={{ width: "100%", height: 10 }}></View>
          </View>
          <View>
            <View style={{ ...styles.container }}>
              <View style={styles.menuContainer}>
                <MenuItem
                  onPress={() => {
                    navigation.navigate("ChamberScreen");
                  }}
                  title={"Câmara"}
                  iconSource={"FontAwesome5"}
                  iconName={"university"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("BoardDirectorsScreen");
                  }}
                  iconName={"user-tie"}
                  iconSource={"FontAwesome5"}
                  title={"Diretoria"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("CouncilorsScreen");
                  }}
                  iconName={"users"}
                  iconSource={"FontAwesome"}
                  title={"Vereadores"}
                />

                <MenuItem
                  iconName={"map-marked-alt"}
                  iconSource={"FontAwesome5"}
                  title={"Município"}
                  onPress={() => {
                    navigation.navigate("CityScreen");
                  }}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("PontosTuristicosScreen");
                  }}
                  iconName={"map"}
                  iconSource={"Foundation"}
                  title={"Turismo"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("NoticiasScreen");
                  }}
                  iconName={"newspaper-o"}
                  iconSource={"FontAwesome"}
                  title={"Notícias"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("AcoesScreen");
                  }}
                  iconName={"account-hard-hat"}
                  iconSource={"MaterialCommunityIcons"}
                  title={"Ações de Vereadores"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("LRFScreen");
                  }}
                  iconName={"hammer"}
                  iconSource={"FontAwesome5"}
                  title={"LRF"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("DiarioOficialScreen");
                  }}
                  iconName={"newsletter"}
                  iconSource={"Entypo"}
                  title={"Diário Oficial"}
                />

                <MenuItem
                  onPress={() => {
                    navigation.navigate("ServicosScreen");
                  }}
                  iconName={"colours"}
                  iconSource={"Entypo"}
                  title={"Serviços"}
                />
                <MenuItem
                  onPress={() => {
                    navigation.navigate("ServicesScreen");
                  }}
                  iconName={"email-newsletter"}
                  iconSource={"MaterialCommunityIcons"}
                  title={"Carta de Serviços"}
                />
                {/* <MenuItem
									onPress={() => {
										Linking.openURL("https://sapl.saogoncalodoamarante.ce.leg.br/parlamentar/");
									}}
									iconName={"television"}
									iconSource={"MaterialCommunityIcons"}
									title={"TV Câmara"} /> */}
                <MenuItem
                  onPress={() => {
                    navigation.navigate("PodcastScreen");
                  }}
                  iconName={"ios-mic"}
                  iconSource={"Ionicons"}
                  title={`Podcast ${strings.townHallName}`}
                />
              </View>
            </View>
          </View>
        </ScrollView>
        <View
          style={{
            width: "100%",
            height: 80,
            padding: 10,
          }}
        >
          <Text
            style={{
              ...styles.footerText,
              fontFamily: "Montserrat_600SemiBold_Italic",
              fontSize: 12,
            }}
          >
            {"CÂMARA MUNICIPAL DE CAUCAIA"}
          </Text>
          <Text style={styles.footerText}>
            {"R. Joaquim Bento Cavalcante, 620 - Grilo, Caucaia-CE, 61600-440"}
          </Text>
          <Text style={styles.footerText}>
            {"DE SEGUNDA A SEXTA "}
          </Text>
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    alignItems: "center",
    gap: 10,
  },
  menuContainer: {
    width: Dimensions.get("window").width > 510 ? 500 : 400,
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  footerText: {
    fontSize: 11,
    textAlign: "center",
    color: "#FFF",
    fontFamily: "Montserrat_400Regular",
  },
});
