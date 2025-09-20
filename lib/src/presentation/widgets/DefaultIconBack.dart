import 'package:flutter/material.dart';

class DefaultIconBack extends StatelessWidget {
  final double left;
  final double top;

  const DefaultIconBack({
    Key? key,
    required this.left,
    required this.top,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Container(
      alignment: Alignment.topLeft,
      margin: EdgeInsets.only(left: left, top: top), // mover el icono
      child: IconButton(
        onPressed: () {
          Navigator.pop(context);
        },
        icon: const Icon(
          Icons.arrow_back_ios,
          size: 40,
          color: Colors.white,
        ),
      ),
    );
  }
}
