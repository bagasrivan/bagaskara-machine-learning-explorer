const classification = [
  { id: 'decision-tree-classifier', name: 'Decision Tree Classifier', categories: ['Tree-Based'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'perceptron', name: 'Perceptron', categories: ['Linear'], inputs: ['Data Numerik', 'Data Teks'], task: 'Classification' },
  { id: 'gaussian-naive-bayes', name: 'Gaussian Naive Bayes', categories: ['Probabilistic'], inputs: ['Data Numerik'], task: 'Classification' },
  { id: 'multinomial-naive-bayes', name: 'Multinomial Naive Bayes', categories: ['Probabilistic'], inputs: ['Data Teks'], task: 'Classification' },
  { id: 'bernoulli-naive-bayes', name: 'Bernoulli Naive Bayes', categories: ['Probabilistic'], inputs: ['Data Teks'], task: 'Classification' },
  { id: 'complement-naive-bayes', name: 'Complement Naive Bayes', categories: ['Probabilistic'], inputs: ['Data Teks'], task: 'Classification' },
  { id: 'linear-discriminant-analysis-lda', name: 'Linear Discriminant Analysis (LDA)', categories: ['Statistical'], inputs: ['Data Numerik'], task: 'Classification' },
  { id: 'logistic-regression', name: 'Logistic Regression', categories: ['Linear', 'Probabilistic'], inputs: ['Data Tabular', 'Data Teks'], task: 'Classification' },
  { id: 'ridge-classifier', name: 'Ridge Classifier', categories: ['Linear', 'Regularization'], inputs: ['Data Tabular', 'Data Teks'], task: 'Classification' },
  { id: 'linear-svm', name: 'Linear SVM', categories: ['Linear', 'Margin-Based'], inputs: ['Data Tabular', 'Data Teks'], task: 'Classification' },
  { id: 'kernel-svm', name: 'Kernel SVM', categories: ['Kernel-Based', 'Margin-Based'], inputs: ['Data Tabular', 'Data Teks', 'Data Gambar'], task: 'Classification' },
  { id: 'k-nearest-neighbors-knn', name: 'K-Nearest Neighbors (KNN)', categories: ['Distance-Based', 'Instance-Based'], inputs: ['Data Tabular', 'Data Teks', 'Data Gambar'], task: 'Classification' },
  { id: 'random-forest-classifier', name: 'Random Forest Classifier', categories: ['Ensemble', 'Tree-Based'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'extra-trees-classifier', name: 'Extra Trees Classifier', categories: ['Ensemble', 'Tree-Based'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'adaboost-classifier', name: 'AdaBoost Classifier', categories: ['Ensemble', 'Boosting'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'gradient-boosting-classifier', name: 'Gradient Boosting Classifier', categories: ['Ensemble', 'Boosting'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'xgboost-classifier', name: 'XGBoost Classifier', categories: ['Ensemble', 'Gradient Boosting'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'lightgbm-classifier', name: 'LightGBM Classifier', categories: ['Ensemble', 'Gradient Boosting'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'catboost-classifier', name: 'CatBoost Classifier', categories: ['Ensemble', 'Gradient Boosting'], inputs: ['Data Tabular'], task: 'Classification' },
  { id: 'quadratic-discriminant-analysis-qda', name: 'Quadratic Discriminant Analysis (QDA)', categories: ['Probabilistic', 'Quadratic'], inputs: ['Data Numerik'], task: 'Classification' },
  { id: 'gaussian-process-classifier', name: 'Gaussian Process Classifier', categories: ['Probabilistic', 'Kernel-Based'], inputs: ['Data Numerik'], task: 'Classification' },
  { id: 'passive-aggressive-classifier', name: 'Passive-Aggressive Classifier', categories: ['Linear', 'Online Learning'], inputs: ['Data Numerik', 'Data Teks'], task: 'Classification' },
]

const regression = [
  { id: 'linear-regression', name: 'Linear Regression', categories: ['Linear'], inputs: ['Data Tabular', 'Data Numerik'], task: 'Regression' },
  { id: 'decision-tree-regressor', name: 'Decision Tree Regressor', categories: ['Tree-Based'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'random-forest-regressor', name: 'Random Forest Regressor', categories: ['Ensemble', 'Tree-Based'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'extra-trees-regressor', name: 'Extra Trees Regressor', categories: ['Ensemble', 'Tree-Based'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'adaboost-regressor', name: 'AdaBoost Regressor', categories: ['Ensemble', 'Boosting'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'gradient-boosting-regressor', name: 'Gradient Boosting Regressor', categories: ['Ensemble', 'Boosting'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'xgboost-regressor', name: 'XGBoost Regressor', categories: ['Ensemble', 'Gradient Boosting'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'lightgbm-regressor', name: 'LightGBM Regressor', categories: ['Ensemble', 'Gradient Boosting'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'catboost-regressor', name: 'CatBoost Regressor', categories: ['Ensemble', 'Gradient Boosting'], inputs: ['Data Tabular'], task: 'Regression' },
  { id: 'ridge-regression', name: 'Ridge Regression', categories: ['Linear', 'Regularization'], inputs: ['Data Tabular', 'Data Teks'], task: 'Regression' },
  { id: 'lasso-regression', name: 'Lasso Regression', categories: ['Linear', 'Regularization'], inputs: ['Data Tabular', 'Data Teks'], task: 'Regression' },
  { id: 'elastic-net-regression', name: 'Elastic Net Regression', categories: ['Linear', 'Regularization'], inputs: ['Data Tabular', 'Data Teks'], task: 'Regression' },
  { id: 'polynomial-regression', name: 'Polynomial Regression', categories: ['Linear', 'Polynomial Features'], inputs: ['Data Numerik'], task: 'Regression' },
  { id: 'support-vector-regression-svr', name: 'Support Vector Regression (SVR)', categories: ['Kernel-Based', 'Margin-Based'], inputs: ['Data Numerik', 'Data Teks', 'Data Gambar'], task: 'Regression' },
  { id: 'k-nearest-neighbors-regressor', name: 'K-Nearest Neighbors Regressor', categories: ['Distance-Based', 'Instance-Based'], inputs: ['Data Numerik', 'Data Teks', 'Data Gambar'], task: 'Regression' },
  { id: 'bayesian-ridge-regression', name: 'Bayesian Ridge Regression', categories: ['Linear', 'Bayesian'], inputs: ['Data Numerik'], task: 'Regression' },
  { id: 'gaussian-process-regressor', name: 'Gaussian Process Regressor', categories: ['Probabilistic', 'Kernel-Based'], inputs: ['Data Numerik'], task: 'Regression' },
  { id: 'huber-regression', name: 'Huber Regression', categories: ['Linear', 'Robust'], inputs: ['Data Numerik'], task: 'Regression' },
  { id: 'theil-sen-regression', name: 'Theil-Sen Regression', categories: ['Linear', 'Robust'], inputs: ['Data Numerik'], task: 'Regression' },
  { id: 'ransac-regression', name: 'RANSAC Regression', categories: ['Linear', 'Robust', 'Consensus-Based'], inputs: ['Data Numerik'], task: 'Regression' },
]

const clustering = [
  { id: 'dbscan', name: 'DBSCAN', categories: ['Density-Based'], inputs: ['Data Numerik', 'Data Gambar'], task: 'Clustering' },
  { id: 'mean-shift', name: 'Mean Shift', categories: ['Density-Based'], inputs: ['Data Numerik', 'Data Gambar'], task: 'Clustering' },
  { id: 'k-means', name: 'K-Means', categories: ['Distance-Based', 'Centroid-Based'], inputs: ['Data Tabular', 'Data Gambar', 'Data Audio'], task: 'Clustering' },
  { id: 'k-medoids', name: 'K-Medoids', categories: ['Distance-Based', 'Partitioning'], inputs: ['Data Numerik'], task: 'Clustering' },
  { id: 'hierarchical-clustering', name: 'Hierarchical Clustering', categories: ['Hierarchical', 'Distance-Based'], inputs: ['Data Numerik', 'Data Gambar', 'Data Teks'], task: 'Clustering' },
  { id: 'birch', name: 'BIRCH', categories: ['Hierarchical', 'Tree-Based'], inputs: ['Data Tabular'], task: 'Clustering' },
  { id: 'gaussian-mixture-model-gmm', name: 'Gaussian Mixture Model (GMM)', categories: ['Probabilistic', 'Model-Based'], inputs: ['Data Numerik', 'Data Gambar', 'Data Audio'], task: 'Clustering' },
  { id: 'spectral-clustering', name: 'Spectral Clustering', categories: ['Graph-Based', 'Similarity-Based'], inputs: ['Data Numerik', 'Data Gambar', 'Data Teks'], task: 'Clustering' },
  { id: 'affinity-propagation', name: 'Affinity Propagation', categories: ['Similarity-Based', 'Message-Passing'], inputs: ['Data Numerik', 'Data Gambar'], task: 'Clustering' },
  { id: 'fuzzy-c-means', name: 'Fuzzy C-Means', categories: ['Fuzzy', 'Centroid-Based'], inputs: ['Data Numerik', 'Data Gambar'], task: 'Clustering' },
  { id: 'hdbscan', name: 'HDBSCAN', categories: ['Density-Based', 'Hierarchical'], inputs: ['Data Numerik', 'Data Gambar'], task: 'Clustering' },
  { id: 'optics', name: 'OPTICS', categories: ['Density-Based', 'Reachability-Based'], inputs: ['Data Numerik'], task: 'Clustering' },
]

const associationRule = [
  { id: 'apriori', name: 'Apriori', categories: ['Association Rule-Based'], inputs: ['Transactional data'], task: 'Association Rule Learning' },
  { id: 'eclat', name: 'Eclat', categories: ['Frequent Itemset Mining'], inputs: ['Transactional data'], task: 'Association Rule Learning' },
  { id: 'fp-growth', name: 'FP-Growth', categories: ['Frequent Pattern Mining', 'Tree-Based'], inputs: ['Transactional data'], task: 'Association Rule Learning' },
]

export const algorithmsByTask = { classification, regression, clustering, associationRule }
export const allAlgorithms = Object.values(algorithmsByTask).flat()
export const taskLabels = {
  classification: 'Classification',
  regression: 'Regression',
  clustering: 'Clustering',
  associationRule: 'Association Rule Learning',
}

export const algorithmDetails = {
  'decision-tree-classifier': {
    description: 'A supervised model that predicts a class by recursively splitting feature space into regions using decision rules.',
    howItWorks: 'At each node, the learner selects a feature and threshold that improve a split criterion such as Gini impurity or information gain. A leaf assigns a class, often using the majority class among its training samples.',
    advantages: ['Can model nonlinear decision boundaries.', 'Rules can be inspected more directly than many complex models.', 'Does not require feature scaling for split selection.'],
    disadvantages: ['A deep tree can overfit; pruning or depth limits are commonly used.', 'Small data changes can produce a different tree.', 'Greedy splits do not guarantee a globally optimal tree.'],
    useCases: ['Interpretable tabular classification', 'Rule-based screening and triage', 'Baseline classification models'],
    python: 'from sklearn.tree import DecisionTreeClassifier\\n\\nmodel = DecisionTreeClassifier(max_depth=4, random_state=0)\\nmodel.fit(X_train, y_train)\\npredictions = model.predict(X_test)',
  },
  'logistic-regression': {
    description: 'A linear classification model that maps a weighted combination of features to class probabilities using a logistic link (or a softmax formulation for multiple classes).',
    howItWorks: 'The model estimates coefficients by optimizing a likelihood-based objective, typically with regularization. A decision rule converts estimated probabilities or scores into class labels.',
    advantages: ['Produces class probability estimates.', 'Efficient and often a strong baseline for linearly separable or approximately linear problems.', 'Regularization can reduce coefficient magnitudes.'],
    disadvantages: ['A linear decision boundary may underfit nonlinear relationships without feature engineering.', 'Feature scale and collinearity can affect optimization and coefficient interpretation.', 'Probability calibration should be assessed for the application.'],
    useCases: ['Binary outcome modeling', 'Text classification with sparse features', 'Interpretable tabular baselines'],
    python: 'from sklearn.linear_model import LogisticRegression\\n\\nmodel = LogisticRegression(max_iter=1000)\\nmodel.fit(X_train, y_train)\\npredictions = model.predict(X_test)',
  },
  'linear-regression': {
    description: 'A supervised model that estimates a continuous target as a linear combination of input features.',
    howItWorks: 'Ordinary least squares chooses coefficients to minimize the sum of squared residuals on the training data. The fitted equation can then be applied to new feature rows.',
    advantages: ['Simple, fast baseline with interpretable coefficients under suitable assumptions.', 'Predictions and residuals are straightforward to inspect.', 'Many extensions support regularization and uncertainty analysis.'],
    disadvantages: ['A linear form may not capture nonlinear relationships without feature transformations.', 'Outliers can strongly affect least-squares estimates.', 'Correlated predictors can make individual coefficients unstable.'],
    useCases: ['Continuous-value forecasting baselines', 'Estimating relationships between numerical features and outcomes', 'Demand or cost estimation'],
    python: 'from sklearn.linear_model import LinearRegression\\n\\nmodel = LinearRegression()\\nmodel.fit(X_train, y_train)\\npredictions = model.predict(X_test)',
  },
  'k-means': {
    description: 'An unsupervised partitioning method that assigns samples to a chosen number of clusters represented by their centroids.',
    howItWorks: 'The algorithm alternates between assigning each sample to its nearest centroid and updating each centroid to the mean of its assigned samples, until convergence or a stopping condition.',
    advantages: ['Conceptually simple and often computationally efficient.', 'Works well for compact, roughly spherical clusters under the chosen distance.', 'Centroids provide a concise summary of each cluster.'],
    disadvantages: ['The number of clusters must be chosen in advance.', 'Results can depend on initialization and feature scaling.', 'Can perform poorly with non-convex clusters, outliers, or very different cluster densities.'],
    useCases: ['Customer or document segmentation after suitable feature representation', 'Image color quantization', 'Exploratory grouping of scaled numerical data'],
    python: 'from sklearn.cluster import KMeans\\n\\nmodel = KMeans(n_clusters=3, random_state=0, n_init=\"auto\")\\nlabels = model.fit_predict(X)',
  },
  dbscan: {
    description: 'A density-based clustering method that groups nearby dense regions and can label sparse points as noise.',
    howItWorks: 'Using a distance threshold (epsilon) and minimum-neighbor count, DBSCAN identifies core points, expands clusters through density-reachable points, and marks points not assigned to a cluster as noise.',
    advantages: ['Does not require a fixed number of clusters.', 'Can find non-spherical cluster shapes.', 'Explicitly identifies some outliers as noise.'],
    disadvantages: ['Results are sensitive to distance scale and parameter choices.', 'A single density threshold may not suit data with varying cluster densities.', 'High-dimensional distances can become less informative.'],
    useCases: ['Spatial hotspot discovery', 'Outlier-aware exploratory clustering', 'Grouping data with irregular cluster boundaries'],
    python: 'from sklearn.cluster import DBSCAN\\n\\nmodel = DBSCAN(eps=0.5, min_samples=5)\\nlabels = model.fit_predict(X)',
  },
}

const pythonExamples = {
  perceptron: `from sklearn.linear_model import Perceptron

model = Perceptron(random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'gaussian-naive-bayes': `from sklearn.naive_bayes import GaussianNB

model = GaussianNB()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'multinomial-naive-bayes': `from sklearn.naive_bayes import MultinomialNB

model = MultinomialNB()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'bernoulli-naive-bayes': `from sklearn.naive_bayes import BernoulliNB

model = BernoulliNB()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'complement-naive-bayes': `from sklearn.naive_bayes import ComplementNB

model = ComplementNB()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'linear-discriminant-analysis-lda': `from sklearn.discriminant_analysis import LinearDiscriminantAnalysis

model = LinearDiscriminantAnalysis()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'ridge-classifier': `from sklearn.linear_model import RidgeClassifier

model = RidgeClassifier()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'linear-svm': `from sklearn.svm import LinearSVC

model = LinearSVC(random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'kernel-svm': `from sklearn.svm import SVC

model = SVC(kernel="rbf")
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'k-nearest-neighbors-knn': `from sklearn.neighbors import KNeighborsClassifier

model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'random-forest-classifier': `from sklearn.ensemble import RandomForestClassifier

model = RandomForestClassifier(n_estimators=200, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'extra-trees-classifier': `from sklearn.ensemble import ExtraTreesClassifier

model = ExtraTreesClassifier(n_estimators=200, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'adaboost-classifier': `from sklearn.ensemble import AdaBoostClassifier

model = AdaBoostClassifier(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'gradient-boosting-classifier': `from sklearn.ensemble import GradientBoostingClassifier

model = GradientBoostingClassifier(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'xgboost-classifier': `from xgboost import XGBClassifier

model = XGBClassifier(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'lightgbm-classifier': `from lightgbm import LGBMClassifier

model = LGBMClassifier(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'catboost-classifier': `from catboost import CatBoostClassifier

model = CatBoostClassifier(iterations=100, verbose=False, random_seed=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'quadratic-discriminant-analysis-qda': `from sklearn.discriminant_analysis import QuadraticDiscriminantAnalysis

model = QuadraticDiscriminantAnalysis()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'gaussian-process-classifier': `from sklearn.gaussian_process import GaussianProcessClassifier

model = GaussianProcessClassifier()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'passive-aggressive-classifier': `from sklearn.linear_model import PassiveAggressiveClassifier

model = PassiveAggressiveClassifier(max_iter=1000, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'decision-tree-regressor': `from sklearn.tree import DecisionTreeRegressor

model = DecisionTreeRegressor(max_depth=5, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'random-forest-regressor': `from sklearn.ensemble import RandomForestRegressor

model = RandomForestRegressor(n_estimators=200, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'extra-trees-regressor': `from sklearn.ensemble import ExtraTreesRegressor

model = ExtraTreesRegressor(n_estimators=200, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'adaboost-regressor': `from sklearn.ensemble import AdaBoostRegressor

model = AdaBoostRegressor(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'gradient-boosting-regressor': `from sklearn.ensemble import GradientBoostingRegressor

model = GradientBoostingRegressor(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'xgboost-regressor': `from xgboost import XGBRegressor

model = XGBRegressor(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'lightgbm-regressor': `from lightgbm import LGBMRegressor

model = LGBMRegressor(n_estimators=100, random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'catboost-regressor': `from catboost import CatBoostRegressor

model = CatBoostRegressor(iterations=100, verbose=False, random_seed=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'ridge-regression': `from sklearn.linear_model import Ridge

model = Ridge(alpha=1.0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'lasso-regression': `from sklearn.linear_model import Lasso

model = Lasso(alpha=0.1)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'elastic-net-regression': `from sklearn.linear_model import ElasticNet

model = ElasticNet(alpha=0.1, l1_ratio=0.5)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'polynomial-regression': `from sklearn.linear_model import LinearRegression
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures

model = make_pipeline(PolynomialFeatures(degree=2, include_bias=False), LinearRegression())
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'support-vector-regression-svr': `from sklearn.svm import SVR

model = SVR(kernel="rbf", C=1.0, epsilon=0.1)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'k-nearest-neighbors-regressor': `from sklearn.neighbors import KNeighborsRegressor

model = KNeighborsRegressor(n_neighbors=5)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'bayesian-ridge-regression': `from sklearn.linear_model import BayesianRidge

model = BayesianRidge()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'gaussian-process-regressor': `from sklearn.gaussian_process import GaussianProcessRegressor

model = GaussianProcessRegressor()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'huber-regression': `from sklearn.linear_model import HuberRegressor

model = HuberRegressor()
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'theil-sen-regression': `from sklearn.linear_model import TheilSenRegressor

model = TheilSenRegressor(random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'ransac-regression': `from sklearn.linear_model import LinearRegression, RANSACRegressor

model = RANSACRegressor(estimator=LinearRegression(), random_state=0)
model.fit(X_train, y_train)
predictions = model.predict(X_test)`,
  'k-medoids': `from sklearn_extra.cluster import KMedoids

model = KMedoids(n_clusters=3, random_state=0)
labels = model.fit_predict(X)`,
  'hierarchical-clustering': `from sklearn.cluster import AgglomerativeClustering

model = AgglomerativeClustering(n_clusters=3)
labels = model.fit_predict(X)`,
  birch: `from sklearn.cluster import Birch

model = Birch(n_clusters=3)
labels = model.fit_predict(X)`,
  'gaussian-mixture-model-gmm': `from sklearn.mixture import GaussianMixture

model = GaussianMixture(n_components=3, random_state=0)
model.fit(X)
labels = model.predict(X)`,
  'spectral-clustering': `from sklearn.cluster import SpectralClustering

model = SpectralClustering(n_clusters=3, random_state=0)
labels = model.fit_predict(X)`,
  'affinity-propagation': `from sklearn.cluster import AffinityPropagation

model = AffinityPropagation(random_state=0)
labels = model.fit_predict(X)`,
  'fuzzy-c-means': `import numpy as np
import skfuzzy as fuzz

# X has shape (n_samples, n_features); cmeans expects features by samples.
centers, memberships, *_ = fuzz.cluster.cmeans(
    X.T, c=3, m=2, error=0.005, maxiter=1000, seed=0
)
labels = np.argmax(memberships, axis=0)`,
  hdbscan: `from hdbscan import HDBSCAN

model = HDBSCAN(min_cluster_size=5)
labels = model.fit_predict(X)`,
  'mean-shift': `from sklearn.cluster import MeanShift

model = MeanShift()
labels = model.fit_predict(X)`,
  optics: `from sklearn.cluster import OPTICS

model = OPTICS(min_samples=5, max_eps=float("inf"))
labels = model.fit_predict(X)`,
  apriori: `from mlxtend.frequent_patterns import apriori

# transactions is a one-hot encoded pandas DataFrame.
itemsets = apriori(transactions, min_support=0.05, use_colnames=True)
print(itemsets.sort_values("support", ascending=False).head())`,
  'fp-growth': `from mlxtend.frequent_patterns import fpgrowth

# transactions is a one-hot encoded pandas DataFrame.
itemsets = fpgrowth(transactions, min_support=0.05, use_colnames=True)
print(itemsets.sort_values("support", ascending=False).head())`,
  eclat: `from collections import defaultdict

transactions = [
    {"bread", "milk"}, {"bread", "diapers", "beer"},
    {"bread", "milk", "diapers"}, {"milk", "diapers", "beer"},
]
min_support_count = 2
vertical = defaultdict(set)
for transaction_id, items in enumerate(transactions):
    for item in items:
        vertical[item].add(transaction_id)

def eclat(prefix, items):
    found = []
    for index, (item, tids) in enumerate(items):
        if len(tids) < min_support_count:
            continue
        itemset = prefix + (item,)
        found.append((itemset, len(tids)))
        suffix = []
        for next_item, next_tids in items[index + 1:]:
            intersection = tids & next_tids
            if len(intersection) >= min_support_count:
                suffix.append((next_item, intersection))
        found.extend(eclat(itemset, suffix))
    return found

frequent_itemsets = eclat((), sorted(vertical.items()))
print(frequent_itemsets)`,
}

const pythonLibraries = {
  'xgboost-classifier': 'xgboost',
  'xgboost-regressor': 'xgboost',
  'lightgbm-classifier': 'lightgbm',
  'lightgbm-regressor': 'lightgbm',
  'catboost-classifier': 'catboost',
  'catboost-regressor': 'catboost',
  'k-medoids': 'scikit-learn-extra',
  'fuzzy-c-means': 'scikit-fuzzy',
  hdbscan: 'hdbscan',
  apriori: 'mlxtend',
  'fp-growth': 'mlxtend',
  eclat: 'Python standard library',
}

export function getAlgorithmDetail(id) {
  const detail = algorithmDetails[id]
  const python = detail?.python ?? pythonExamples[id]
  if (!detail && !python) return null
  return {
    ...detail,
    python,
    pythonLibrary: pythonLibraries[id] ?? 'scikit-learn',
  }
}
