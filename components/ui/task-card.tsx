import { useTaskContext } from "@/components/providers/task-provider";
import { ITaskProps } from "@/types/task.type";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Link } from "expo-router";
import React from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function TaskCard({ task }: { task: ITaskProps }) {
  const { deleteTask, toggleTaskComplete } = useTaskContext();

  const handleDeleteTask = (id: string) => {
    Alert.alert(
      "Delete Task",
      "Are you sure you want to delete this task?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTask(id),
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <TouchableOpacity
      onPress={() => toggleTaskComplete(task.id)}
      key={task.id}
      className={`bg-card mb-4 rounded-2xl shadow relative overflow-hidden`}
      activeOpacity={0.7}>
      <View>
        {task.completed && (
          <View className="w-full h-full absolute top-0 left-0 bg-primary/70 items-center justify-center">
            <View className="bg-primary-foreground size-8 rounded-full items-center justify-center">
              <AntDesign name="check" size={14} color="black" />
            </View>
            <Text className="text-white text-xs font-bold text-center">Completed</Text>
          </View>
        )}
        <View className="p-4 -z-10">
          <View>
            <View className="flex-row items-center mb-2 gap-2">
              <Text className={`text-card-foreground text-lg font-bold`}>{task.title}</Text>
            </View>
            <Text className="text-card-foreground text-sm capitalize underline">{task?.priority} Priority</Text>
          </View>
          <View>
            <Text className={`text-card-foreground mt-2`}>{task.description || "No description provided."}</Text>
            {task.tags?.length && (
              <View className="flex-row flex-wrap mt-2 gap-2">
                {task.tags.map((tag, index) => (
                  <Text key={index} className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs">
                    #{tag}
                  </Text>
                ))}
              </View>
            )}
          </View>
          {!task.completed && (
            <View className="flex-row gap-2 items-end justify-end mt-4">
              <TouchableOpacity onPress={() => handleDeleteTask(task.id)} className="p-1 rounded-lg bg-red-500/10">
                <MaterialIcons name="delete" size={20} color="black" className="!text-red-600" />
              </TouchableOpacity>
              <Link href={{ pathname: "/(root)/create", params: { id: task.id } }} className="p-1 rounded-lg bg-primary/10">
                <MaterialIcons name="edit" size={20} color="black" className="!text-primary" />
              </Link>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
