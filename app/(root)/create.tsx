import { useTaskContext } from "@/components/providers/task-provider";
import { ITaskProps, ZTaskProps } from "@/types/task.type";
import { Link, useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Text, TextInput, ToastAndroid, TouchableOpacity, View } from "react-native";

// This screen is used for both creating and updating tasks.
// If an ID is provided in the params, it will update the task; otherwise, it will create a new one.

export default function CreateUpdateScreen() {
  const { id: taskId } = useLocalSearchParams() as { id?: string };
  const { addTask, tasks, updateTask } = useTaskContext();
  const router = useRouter();
  const [task, setTask] = React.useState<ITaskProps>({
    completed: false,
    priority: "medium",
  } as ITaskProps);

  useEffect(() => {
    if (taskId) {
      // If taskId is provided, fetch the task details to update.
      const existingTask = tasks.find((t) => t.id === taskId);
      if (existingTask) {
        setTask(existingTask);
      }
    }
  }, [taskId]);

  const handleChange = (name: keyof ITaskProps, value: any) => {
    setTask((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setTask({
      completed: false,
      priority: "medium",
    } as ITaskProps);
  };

  const handSubmit = async () => {
    try {
      const data = {
        ...task,
        id: taskId || new Date().getTime().toString(),
      };

      // Validate data using Zod schema before adding the task.
      const parsedTask = ZTaskProps.safeParse(data);

      if (!parsedTask.success) {
        console.log(parsedTask.error);
        ToastAndroid.show("Please fill all required inputs.", ToastAndroid.SHORT);
        return;
      }

      // If taskId is provided, we are in update mode.
      if (taskId) {
        updateTask(taskId, parsedTask.data);
      } else {
        addTask(parsedTask.data);
      }

      router.push("/(root)");

      console.log("Task submitted:", parsedTask.data);
    } catch (error) {
      console.error("Error submitting task:", error);
      ToastAndroid.show("An error occurred while adding the task.", ToastAndroid.SHORT);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <View className="flex-1 bg-background">
        <View className="px-6 py-4 pt-12">
          <Text className="text-primary-foreground  text-center text-xl font-bold">{taskId ? "Update Task" : "Create New Task"}</Text>
        </View>

        <View className="flex-1 p-6">
          <Text className="text-foreground font-medium mb-2">Title *</Text>
          <TextInput
            value={task.title}
            onChangeText={(value) => handleChange("title", value)}
            className="bg-grey5 border border-grey3 rounded-lg p-3 mb-4 text-foreground"
            placeholder="Enter task title"
            placeholderTextColor="rgb(158, 158, 158)"
            autoFocus
          />

          <Text className="text-foreground font-medium mb-2">Description</Text>
          <TextInput
            value={task.description}
            onChangeText={(value) => handleChange("description", value)}
            className="bg-grey5 border border-grey3 rounded-lg p-3 mb-4 text-foreground"
            placeholder="Enter task description (optional)"
            placeholderTextColor="rgb(158, 158, 158)"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />

          <Text className="text-foreground font-medium mb-2">Priority</Text>
          <View className="flex-row mb-4">
            {(["low", "medium", "high"] as const).map((option) => (
              <TouchableOpacity
                key={option}
                onPress={() => handleChange("priority", option)}
                className={`flex-1 p-3 rounded-lg mr-2 ${task.priority === option ? "bg-primary" : "bg-grey4"}`}>
                <Text className={`text-center font-medium capitalize ${task.priority === option ? "text-primary-foreground" : "text-foreground"}`}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text className="text-foreground font-medium mb-2">Tags</Text>
          <TextInput
            value={task.tags?.join(", ")}
            onChangeText={(value) =>
              handleChange(
                "tags",
                value.split(",").map((tag) => tag.trim())
              )
            }
            className="bg-grey5 border border-grey3 rounded-lg p-3 mb-6 text-foreground"
            placeholder="Enter tags separated by commas (e.g., work, urgent)"
            placeholderTextColor="rgb(158, 158, 158)"
          />

          <View className="flex-row gap-4">
            <Link href="/(root)" onPress={handleCancel} className="flex-1 bg-grey4 p-4 rounded-lg">
              <Text className="text-foreground text-center font-medium">Cancel</Text>
            </Link>
            <TouchableOpacity onPress={handSubmit} className="flex-1 bg-primary p-4 rounded-lg">
              <Text className="text-primary-foreground text-center font-medium">{taskId ? "Update Task" : "Create Task"}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
