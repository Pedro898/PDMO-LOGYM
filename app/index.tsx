import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  // Guarda o texto que a pessoa digita no campo.
  const [campeao, setCampeao] = useState("");

  // Guarda o nome confirmado depois que a pessoa aperta o botao.
  const [aposta, setAposta] = useState("");

  // Confirma a aposta usando o texto digitado sem espacos extras.
  const confirmarAposta = () => {
    setAposta(campeao.trim());
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Quem vai ser campeao do mundo?</Text>

      {/* Campo onde a pessoa digita o nome do possivel campeao. */}
      <TextInput
        style={styles.campo}
        placeholder="Digite o nome do campeao"
        value={campeao}
        onChangeText={setCampeao}
      />

      {/* Botao que mostra a mensagem com o nome digitado. */}
      <Button title="Apostar" onPress={confirmarAposta} />

      {/* A mensagem aparece apenas depois que existe uma aposta confirmada. */}
      {aposta ? (
        <Text style={styles.mensagem}>Voce apostou em {aposta}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    gap: 16,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  campo: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  mensagem: {
    fontSize: 18,
    textAlign: "center",
  },
});
