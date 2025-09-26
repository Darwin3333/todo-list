import { todoDataType } from "@/types/todoDataType";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Checkbox } from "expo-checkbox";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import sapo from "../assets/images/sapo.webp";
import { s } from "./style";

export default function Index() {
  const todoData: todoDataType[] = [
    { id: 1, title: "Learn React Native", isDone: false },
    { id: 2, title: "Build a ToDo App", isDone: false },
    { id: 3, title: "Deploy the App", isDone: false },
    { id: 4, title: "Write Documentation", isDone: true },
  ];
  const [todos, setTodo] = useState<todoDataType[]>(todoData);
  const [todoText, setTodoText] = useState<string>("");

  useEffect(() => {
    const getTodos = async () => {
      try {
        const todos = await AsyncStorage.getItem("todos");
        if (todos !== null) {
          setTodo(JSON.parse(todos));
        }
      } catch (error) {
        console.error("Error fetching todos from AsyncStorage", error);
      }
    };
    getTodos();
  }, []);

  const addTodo = async () => {
    try {
      if (todoText.trim().length === 0) return;

      const newTodo = {
        id: todos.length + 1,
        title: todoText,
        isDone: false,
      };
      setTodo((prevTodos) => [...prevTodos, newTodo]);
      await AsyncStorage.setItem("todos", JSON.stringify(todos));
      setTodoText("");
      Keyboard.dismiss();
    } catch (error) {
      console.error("Error saving todos to AsyncStorage", error);
    }
  };

  const delTodo = (item: todoDataType) => {
    const newTododata = todos.filter((todo) => todo.id !== item.id);
    setTodo(newTododata);
  };

  return (
    <SafeAreaView style={s.container}>
      <View style={s.header}>
        <TouchableOpacity
          onPress={() => {
            alert("Menu");
          }}
        >
          <Ionicons name="menu" size={24} color={"#333"}></Ionicons>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => {}}>
          <Image
            source={sapo}
            style={{ width: 40, height: 40, borderRadius: 20 }}
          />
        </TouchableOpacity>
      </View>
      <View style={s.searchBar}>
        <Ionicons name="search" size={24} color={"#333"} />
        <TextInput
          style={s.searchInput}
          placeholder="Search"
          placeholderTextColor="#999"
          clearButtonMode="always"
        />
      </View>
      <FlatList
        data={[...todos].reverse()}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TodoItem todo={item} />}
      />
      <KeyboardAvoidingView
        style={s.footer}
        behavior="padding"
        keyboardVerticalOffset={20}
      >
        <TextInput
          placeholder="Add new ToDo"
          onChangeText={(text) => setTodoText(text)}
          value={todoText}
          placeholderTextColor="#999"
          style={s.newTodoInput}
          autoCorrect={false}
        />
        <TouchableOpacity onPress={() => addTodo()} style={s.addButton}>
          <Ionicons name="add" size={24} color={"#fff"} />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const TodoItem = ({ todo }: { todo: todoDataType }) => (
  <View style={s.todoContainer}>
    <View style={s.todoInfoContainer}>
      <Checkbox
        value={todo.isDone}
        color={todo.isDone ? "#4630EB" : undefined}
      />
      <Text
        style={
          (s.todoText, todo.isDone && { textDecorationLine: "line-through" })
        }
      >
        {todo.title}
      </Text>
    </View>
    <TouchableOpacity onPress={() => {}}>
      <Ionicons name="trash" size={24} color={"red"} />
    </TouchableOpacity>
  </View>
);
