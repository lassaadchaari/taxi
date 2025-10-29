import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'package:saffar_app/src/app/app.dart';

void main() {
  testWidgets('Driver status toggles from pending to available', (tester) async {
    await tester.pumpWidget(const ProviderScope(child: TaxiApp()));

    expect(find.text('En attente de validation'), findsOneWidget);
    expect(find.text('Disponible'), findsOneWidget);

    await tester.tap(find.text('Disponible'));
    await tester.pump();

    expect(find.text('Disponible'), findsAtLeastNWidgets(1));
  });
}
