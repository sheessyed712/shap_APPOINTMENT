import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const StaffService = sequelize.define(
  'StaffService',
  {
    staff_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: 'staff_profiles',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    service_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      references: {
        model: 'services',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
  },
  {
    tableName: 'staff_services',
    timestamps: false,
    underscored: true,
  }
);

export default StaffService;