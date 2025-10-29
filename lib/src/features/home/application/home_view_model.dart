import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'home_state.dart';

final homeViewModelProvider =
    StateNotifierProvider<HomeViewModel, HomeState>((ref) {
  return HomeViewModel();
});

class HomeViewModel extends StateNotifier<HomeState> {
  HomeViewModel() : super(const HomeState(driverStatus: DriverStatus.pendingActivation));

  void setDriverStatus(DriverStatus status) {
    state = state.copyWith(driverStatus: status);
  }
}
