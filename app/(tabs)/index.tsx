// Importa React e o hook useState
import React, { useState } from "react";

// Importa componentes básicos do React Native
import {
  Alert, // Exibe alertas nativos
  FlatList, // Lista otimizada para grandes quantidades de dados
  SafeAreaView, // Garante que o conteúdo não fique em áreas inseguras (notch, barra de status)
  StyleSheet, // Cria estilos de forma otimizada
  Text, // Exibe textos
  TextInput, // Campo de entrada de texto
  TouchableOpacity, // Botão que reage ao toque com efeito de opacidade
  View, // Container genérico
} from "react-native";

// Define o tipo de dados para cada registro da lista
type Registro = {
  id: number;        // Identificador único
  nome: string;      // Nome da pessoa
  telefone: string;  // Telefone
};

// Componente principal da tela
export default function Index() {

  // Estado com lista inicial de registros
  const [registros, setRegistros] = useState<Registro[]>([
    { id: 1, nome: "Ana", telefone: "99999-1111" },
    { id: 2, nome: "Bruno", telefone: "98888-2222" },
  ]);

  // Controla se o formulário está visível ou não
  const [mostrarForm, setMostrarForm] = useState<boolean>(false);

  // Campos controlados do formulário
  const [nome, setNome] = useState<string>("");
  const [telefone, setTelefone] = useState<string>("");

  // ID que será usado para o próximo registro
  const [proximoId, setProximoId] = useState<number>(3);

  // Abre o formulário e limpa os campos
  function abrirFormulario() {
    setNome("");
    setTelefone("");
    setMostrarForm(true);
  }

  // Salva um novo registro na lista
  function salvar() {
    // Valida se nome e telefone não estão vazios
    if (!nome.trim() || !telefone.trim()) {
      Alert.alert("Atenção", "Preencha nome e telefone.");
      return;
    }

    // Cria o novo objeto de registro
    const novo: Registro = {
      id: proximoId,
      nome: nome.trim(),
      telefone: telefone.trim(),
    };

    // Adiciona o novo registro à lista
    setRegistros((antigos) => [...antigos, novo]);

    // Incrementa o ID para o próximo registro
    setProximoId((v) => v + 1);

    // Fecha o formulário
    setMostrarForm(false);
  }

  // Componente para renderizar cada item da lista
  const Item = ({ item }: { item: Registro }) => (
    <View style={styles.item}>
      <Text>
        {item.id} - {item.nome} - {item.telefone}
      </Text>
    </View>
  );

  // Renderização da interface
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Telefones</Text>

      {/* Formulário - aparece apenas se mostrarForm for true */}
      {mostrarForm && (
        <View style={styles.form}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            placeholder="Ex.: Carlos"
            value={nome}
            onChangeText={setNome} // Atualiza estado ao digitar
            style={styles.input}
          />

          <Text style={styles.label}>Telefone</Text>
          <TextInput
            placeholder="Ex.: 97777-3333"
            value={telefone}
            onChangeText={setTelefone}
            style={styles.input}
            keyboardType="phone-pad" // Abre teclado numérico
          />

          {/* Botões do formulário */}
          <View style={styles.botoesLinha}>
            <TouchableOpacity
              style={[styles.botao, styles.btnCancelar]}
              onPress={() => setMostrarForm(false)} // Fecha formulário
            >
              <Text>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.botao, styles.btnSalvar]}
              onPress={salvar} // Salva dados
            >
              <Text>Salvar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Lista de registros */}
      <FlatList
        data={[...registros].sort((a, b) => a.id - b.id)} // Ordena por ID
        keyExtractor={(item) => String(item.id)}           // Chave única
        renderItem={({ item }) => <Item item={item} />}    // Componente para renderizar cada item
        ListEmptyComponent={<Text>Nenhum registro.</Text>} // Caso não haja dados
        contentContainerStyle={{ paddingBottom: 80 }}      // Espaço extra no final
      />

      {/* Botão flutuante para abrir formulário */}
      {!mostrarForm && (
        <TouchableOpacity style={styles.fab} onPress={abrirFormulario}>
          <Text style={styles.fabTexto}>+</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  titulo: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },

  item: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    marginBottom: 8,
  },

  form: {
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
  },

  label: { marginTop: 8, marginBottom: 4, fontSize: 12, color: "#444" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    padding: 10,
  },

  botoesLinha: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  botao: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    marginLeft: 8,
  },
  btnCancelar: { backgroundColor: "#eee" },
  btnSalvar: { backgroundColor: "#c7f5c4" },

fab: {
  position: "absolute",
  bottom: 100, // altura que você já ajustou para ficar acima do menu
  right: 20,   // agora na borda direita
  width: 56,
  height: 56,
  borderRadius: 28,
  backgroundColor: "#4f46e5",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 999,
  elevation: 8,
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
},
  fabTexto: { color: "#fff", fontSize: 28, marginTop: -2 },
});
