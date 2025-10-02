from sklearn.linear_model import LogisticRegression
import numpy as np
import joblib

X = np.random.randint(50, 100, (50, 5))
y = np.random.randint(0, 2, 50)

model = LogisticRegression()
model.fit(X, y)

joblib.dump(model, "model.pkl")
print("Dummy model saved.")
