import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../application/home_state.dart';
import '../application/home_view_model.dart';

class HomeView extends ConsumerWidget {
  const HomeView({super.key});

  static const routeName = 'driver-dashboard';

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final state = ref.watch(homeViewModelProvider);

    return Scaffold(
      appBar: AppBar(
        title: const Text('Tableau de bord chauffeur'),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Statut du chauffeur',
              style: Theme.of(context).textTheme.titleLarge,
            ),
            const SizedBox(height: 12),
            Text(
              _statusLabel(state.driverStatus),
              style: Theme.of(context).textTheme.headlineSmall,
            ),
            const SizedBox(height: 24),
            Text(
              'Cet écran servira de point de départ pour afficher les tickets prépayés, les demandes en temps réel et les raccourcis vers les actions quotidiennes du chauffeur.',
              style: Theme.of(context).textTheme.bodyLarge,
            ),
            const Spacer(),
            Wrap(
              spacing: 12,
              children: DriverStatus.values
                  .map(
                    (status) => ElevatedButton(
                      onPressed: () =>
                          ref.read(homeViewModelProvider.notifier).setDriverStatus(status),
                      child: Text(_statusLabel(status)),
                    ),
                  )
                  .toList(),
            ),
          ],
        ),
      ),
    );
  }

  String _statusLabel(DriverStatus status) {
    switch (status) {
      case DriverStatus.pendingActivation:
        return 'En attente de validation';
      case DriverStatus.ready:
        return 'Disponible';
      case DriverStatus.offline:
        return 'Hors ligne';
    }
  }
}
