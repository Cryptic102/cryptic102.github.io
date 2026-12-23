## Problem

Oral cancer is often found late, and checking tissue under a microscope is slow. This project, made with Hasnat Abdullah, tests whether neural networks can tell cancer from healthy tissue in 1,224 images at each of two magnifications.

## Approach

1. Leave out the copies that came already altered with the dataset, so the same tissue can’t appear in both training and testing.
2. Train seven networks, then the same seven with an attention module that helps them focus.
3. Compare two magnifications and two ways of preparing the images.
4. Let the five best networks vote, and draw heat maps of where they look.

![A tissue image, a heat map of the areas the model used, and the two laid over each other](/assets/images/oral-gradcam.webp)

## What I learned

**Attention helps, but not always.** Six of the seven networks improved, by 2.4 points on average. EfficientNet got worse. It already has attention built in.

**Read past the best number.** The vote caught every cancer image in the test set. It also raised a false alarm on 7 of 29 healthy images.

**Small test, careful claim.** The test set comes from one source and has only 29 healthy images. This is a study, not a medical tool. Doctors would need much larger tests from many hospitals.
