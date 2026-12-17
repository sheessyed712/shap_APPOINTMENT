import sequelize from '../config/db.js';
import User from './user.models.js';
import StaffProfile from './staffProfile.model.js';
import Service from './service.model.js';
import StaffService from './staffService.model.js';
import AvailabilitySchedule from './availabilitySchedule.model.js';
import Appointment from './appointment.model.js';
import Payment from './payment.model.js';
import Review from './review.model.js';
import Notification from './notification.model.js';

// User <-> StaffProfile (1:1)
User.hasOne(StaffProfile, { foreignKey: 'user_id', as: 'staffProfile' });
StaffProfile.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// StaffProfile <-> Service (Many:Many)
StaffProfile.belongsToMany(Service, {
  through: StaffService,
  foreignKey: 'staff_id',
  otherKey: 'service_id',
  as: 'services',
});
Service.belongsToMany(StaffProfile, {
  through: StaffService,
  foreignKey: 'service_id',
  otherKey: 'staff_id',
  as: 'staff',
});

// StaffProfile -> AvailabilitySchedule (1:Many)
StaffProfile.hasMany(AvailabilitySchedule, { foreignKey: 'staff_id', as: 'schedules' });
AvailabilitySchedule.belongsTo(StaffProfile, { foreignKey: 'staff_id', as: 'staff' });

// Appointments relations
User.hasMany(Appointment, { foreignKey: 'customer_id', as: 'appointments' });
Appointment.belongsTo(User, { foreignKey: 'customer_id', as: 'customer' });

StaffProfile.hasMany(Appointment, { foreignKey: 'staff_id', as: 'appointments' });
Appointment.belongsTo(StaffProfile, { foreignKey: 'staff_id', as: 'staff' });

Service.hasMany(Appointment, { foreignKey: 'service_id', as: 'appointments' });
Appointment.belongsTo(Service, { foreignKey: 'service_id', as: 'service' });

// Appointment <-> Payment (1:1)
Appointment.hasOne(Payment, { foreignKey: 'appointment_id', as: 'payment' });
Payment.belongsTo(Appointment, { foreignKey: 'appointment_id', as: 'appointment' });

// Appointment <-> Review (1:1)
Appointment.hasOne(Review, { foreignKey: 'appointment_id', as: 'review' });
Review.belongsTo(Appointment, { foreignKey: 'appointment_id', as: 'appointment' });

User.hasMany(Review, { foreignKey: 'customer_id', as: 'reviews' });
Review.belongsTo(User, { foreignKey: 'customer_id', as: 'customer' });

StaffProfile.hasMany(Review, { foreignKey: 'staff_id', as: 'reviews' });
Review.belongsTo(StaffProfile, { foreignKey: 'staff_id', as: 'staff' });

// Appointment -> Notification (1:Many)
Appointment.hasMany(Notification, { foreignKey: 'appointment_id', as: 'notifications' });
Notification.belongsTo(Appointment, { foreignKey: 'appointment_id', as: 'appointment' });

User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

export {
  sequelize,
  User,
  StaffProfile,
  Service,
  StaffService,
  AvailabilitySchedule,
  Appointment,
  Payment,
  Review,
  Notification,
};