import 'package:equatable/equatable.dart';

class HomeState extends Equatable {
  const HomeState({required this.driverStatus});

  final DriverStatus driverStatus;

  HomeState copyWith({DriverStatus? driverStatus}) {
    return HomeState(
      driverStatus: driverStatus ?? this.driverStatus,
    );
  }

  @override
  List<Object?> get props => [driverStatus];
}

enum DriverStatus {
  pendingActivation,
  ready,
  offline,
}
