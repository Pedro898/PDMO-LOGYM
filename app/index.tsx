// Importa o React e o Hook useState para controlar os estados.
import React, { useState } from "react";

// Importa os componentes que serão utilizados na tela.
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
} from "react-native";

// Componente principal do aplicativo.
export default function App() {
  // Estado que guarda o nome digitado pelo usuário.
  const [nome, setNome] = useState("");

  // Estado que guarda o campeão digitado.
  const [campeao, setCampeao] = useState("");

  // Estado que guarda a mensagem final exibida na tela.
  const [mensagem, setMensagem] = useState("");

  // Função executada quando o botão for pressionado.
  const confirmarPalpite = () => {
    // Remove espaços vazios no início e no fim do texto.
    const nomeLimpo = nome.trim();
    const campeaoLimpo = campeao.trim();

    // Verifica se algum campo está vazio.
    if (nomeLimpo === "" || campeaoLimpo === "") {
      setMensagem("Preencha todos os campos!");
      return;
    }

    // Monta a mensagem que será exibida.
    setMensagem(
      `${nomeLimpo}, você fez seu palpite em ${campeaoLimpo}!`
    );
  };

  // Interface do aplicativo.
  return (
    <View style={styles.container}>

      {/* Imagem exibida no topo */}
      <Image
      source={require("../assets/images/copinhalinda.webp")}
      style={styles.imagem}
       />

      {/* Título principal */}
      <Text style={styles.titulo}>
        Quem vai ser campeão do mundo?
      </Text>

      {/* Texto do campo nome */}
      <Text style={styles.label}>
        Digite seu nome:
      </Text>

      {/* Campo para digitar o nome */}
      <TextInput
        style={styles.campo}
        placeholder="Seu nome"
        value={nome}
        onChangeText={setNome}
      />

      {/* Texto do campo campeão */}
      <Text style={styles.label}>
        Quem você acha que será campeão?
      </Text>

      {/* Campo para digitar o campeão */}
      <TextInput
        style={styles.campo}
        placeholder="Digite o nome da seleção"
        value={campeao}
        onChangeText={setCampeao}
      />

      {/* Botão que chama a função confirmarPalpite */}
      <Button
        title="Enviar Palpite"
        onPress={confirmarPalpite}
      />

      {/* Exibe a mensagem apenas quando existir texto */}
      {mensagem !== "" && (
        <Text style={styles.mensagem}>
          {mensagem}
        </Text>
      )}
    </View>
  );
}

// Estilos da aplicação.
const styles = StyleSheet.create({

  // Container principal.
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#ffffff",
  },

  // Estilo da imagem.
  imagem: {
    width: 180,
    height: 180,
    alignSelf: "center",
    marginBottom: 20,
    resizeMode: "contain",
  },

  // Estilo do título.
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#000",
  },

  // Texto acima dos campos.
  label: {
    fontSize: 16,
    marginBottom: 5,
    marginTop: 10,
    fontWeight: "600",
  },

  // Campo de texto.
  campo: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
  },

  // Mensagem final.
  mensagem: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "green",
  },
});