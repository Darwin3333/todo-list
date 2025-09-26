import { StyleSheet } from "react-native";
export const s = StyleSheet.create({
  container: {
    flex: 1, //me permitiu ocupar toda a tela
    paddingHorizontal: 20, //me permitiu dar um espaçamento nas laterais
    backgroundColor: "#f5f5f5", //me permitiu deixar o fundo da tela cinza claro
  },
  header: {
    flexDirection: "row", //me permitiu colocar o ionicon e a imagem na mesma linha
    marginBottom: 20, //me permitiu dar um espaçamento entre o header e a lista
    justifyContent: "space-between", //me permitiu deixar o ionicon e a imagem nas extremidades
    alignItems: "center", //me permitiu deixar o ionicon e a imagem alinhados verticalmente
  },
  searchBar: {
    flexDirection: "row", //me permitiu colocar o ionicon e o textinput na mesma linha
    backgroundColor: "#fff", //me permitiu deixar o fundo da search bar branco
    padding: 16, //me permitiu dar um espaçamento interno na search bar
    borderRadius: 10, //me permitiu deixar as bordas da search bar arredondadas
    gap: 10, //me permitiu dar um espaçamento entre o ionicon e o textinput
    marginBottom: 20, //me permitiu dar um espaçamento entre a search bar e a lista
  },
  searchInput: {
    flex: 1, //me permitiu ocupar todo o espaço disponível na search bar
    fontSize: 16, //me permitiu aumentar o tamanho da fonte do textinput
    color: "#333", //me permitiu deixar a cor da fonte do textinput cinza escuro
  },
  todoContainer: {
    flexDirection: "row", //me permitiu colocar o checkbox, o texto e o ionicon na mesma linha
    justifyContent: "space-between", //me permitiu deixar o checkbox e o texto alinhados a esquerda e o ionicon alinhado a direita
    backgroundColor: "#fff",
    padding: 16, //me permitiu dar um espaçamento interno na todo
    borderRadius: 10, //me permitiu deixar as bordas da todo arredondadas
    marginBottom: 20, //me permitiu dar um espaçamento entre as todos
  },
  todoInfoContainer: {
    flexDirection: "row", //me permitiu colocar o checkbox e o texto na mesma linha
    gap: 10, //me permitiu dar um espaçamento entre o checkbox e o texto},
    alignItems: "center", //me permitiu alinhar o checkbox e o texto verticalmente
  },
  todoText: {
    fontSize: 16, //me permitiu aumentar o tamanho da fonte do texto
  },
  footer: {
    flexDirection: "row", //me permitiu colocar o textinput e o botão na mesma linha
    alignItems: "center", //me permitiu alinhar o textinput e o botão verticalmente
    justifyContent: "space-between", //me permitiu deixar o textinput e o botão nas extremidades
  },
  newTodoInput: {
    flex: 1,
    backgroundColor: "#fff", //me permitiu deixar o fundo do textinput branco
    padding: 16, //me permitiu dar um espaçamento interno no textinput
    borderRadius: 10, //me permitiu deixar as bordas do textinput arredondadas
    fontSize: 16, //me permitiu aumentar o tamanho da fonte do textinput
    color: "#333", //me permitiu deixar a cor da fonte do textinput cinza escuro
  },
  addButton: {
    backgroundColor: "#4630EB", //me permitiu deixar o fundo do botão roxo
    padding: 8, //me permitiu dar um espaçamento interno no botão
    borderRadius: 10, //me permitiu deixar as bordas do botão arredondadas
    marginLeft: 20, //me permitiu dar um espaçamento entre o textinput e o botão
  },
});
