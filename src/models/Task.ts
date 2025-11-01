import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db";

export class Task extends Model {
  public id!: number;
  public title!: string;
  public description!: string;
  public assignedTo!: string;
  public completed!: boolean;
}

Task.init(
  {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    assignedTo: { type: DataTypes.STRING },
    completed: { type: DataTypes.BOOLEAN, defaultValue: false }
  },
  { sequelize, modelName: "Task" }
);
