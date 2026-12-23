/* Symbol tables: sysneuro, cogsci, psych, ling, econ, socio. Format: spec/SYMSPEC.md */
const SYM_10 = {

sysneuro: [
  {s:R`r`, k:'variable', n:'firing rate', u:'s⁻¹ (spikes per second)', in:['eq1'], d:'Model output: the expected instantaneous rate of one neuron at time \\(t\\), non-negative. It is compared with the spike count averaged over repeated presentations of the same stimulus, not with a single trial.'},
  {s:R`f`, k:'function', n:'static nonlinearity', u:'s⁻¹ (spikes per second)', in:['eq1'], d:'Maps the filtered stimulus to a non-negative rate; it has no memory. Estimated after the filter, by plotting measured rate against filter output, or assumed (rectifier, exponential, sigmoid).'},
  {s:R`k`, k:'function', n:'linear filter (temporal receptive field)', u:'(stimulus unit)⁻¹ s⁻¹ if the filter output is dimensionless', in:['eq1'], d:'Weight given to the stimulus a time \\(\\tau\\) in the past, defined for \\(\\tau\\ge0\\) so that the model is causal. Fitted by reverse correlation (the spike-triggered average for white-noise input). For a spatial stimulus \\(k\\) also depends on position and the integral includes a sum over space.'},
  {s:R`s`, k:'variable', n:'stimulus', u:'stimulus unit (e.g. contrast, 1)', in:['eq1'], d:'Stimulus value as a function of time, usually measured as the deviation from its mean. Set by the experimenter. Not the unit state \\(s_i\\) of the Hopfield network.'},
  {s:R`\tau`, k:'variable', n:'time lag', u:'s', in:['eq1'], d:'Integration variable: how long before the present the stimulus occurred. Not a time constant in this formula.'},
  {s:R`t`, k:'variable', n:'time', u:'s', d:'Laboratory time, measured from stimulus or trial onset.'},

  {s:R`\hat{\vec{\theta}}`, k:'variable', n:'decoded movement direction (population vector)', u:'1', d:'Vector whose direction is the estimate of the movement direction. After division by the summed weights its length lies between 0 and 1 for non-negative weights, and is short when the active cells disagree. The hat marks an estimate; the symbol is a vector here, whereas \\(\\theta\\) in a tuning curve is an angle.'},
  {s:R`r_i | r_j`, k:'variable', n:'firing rate of neuron i or j', u:'s⁻¹ (spikes per second)', d:'Mean rate of cell \\(i\\) in the analysis window; \\(i\\) runs over the recorded cells. In the population vector the original weights are rates relative to each cell\'s baseline, which can be negative; raw rates give a biased direction unless preferred directions and baselines are evenly spread.'},
  {s:R`\mathbf{c}_i`, k:'parameter', n:'preferred direction of neuron i', u:'1', d:'Unit vector along the movement direction for which cell \\(i\\) fires most. Obtained by fitting a cosine tuning curve to that cell\'s rates over several movement directions.'},

  {s:R`\tau`, k:'parameter', n:'unit time constant', u:'s', in:['eq3'], d:'Time in which a unit relaxes to its input when isolated. Fitted or assumed, commonly about 10 to 100 ms. In a rate network it is an effective constant, not necessarily the membrane time constant.'},
  {s:R`\mathbf{x}`, k:'variable', n:'network activation state', u:'1 (or mV)', d:'Vector with one component per unit, read as the synaptic input or activation before the nonlinearity. The firing rates are \\(\\phi(\\mathbf{x})\\), not \\(\\mathbf{x}\\) itself.'},
  {s:R`W`, k:'parameter', n:'recurrent weight matrix', u:'unit of x per unit of rate; 1 in scaled models', d:'Entry \\(W_{ij}\\) is the effective strength from unit \\(j\\) to unit \\(i\\); positive for excitation, negative for inhibition. Trained, fitted to recordings, or constrained by a connectome, and in general not symmetric.'},
  {s:R`\phi`, k:'function', n:'activation-to-rate nonlinearity', u:'1 (or s⁻¹)', d:'Applied to each component separately; usually a hyperbolic tangent, sigmoid or rectifier. Chosen by the modeller.'},
  {s:R`\mathbf{u}`, k:'variable', n:'external input', u:'same as x', d:'Time-dependent drive to each unit from outside the recurrent network, such as sensory or cue signals. Prescribed by the task.'},

  {s:R`\Delta`, k:'operator', n:'change or difference', d:'\\(\\Delta w\\) is the change in a synaptic weight after one event or update; \\(\\Delta t=t_{\\rm post}-t_{\\rm pre}\\) is the spike-time difference, positive when the presynaptic spike comes first.'},
  {s:R`w | w_{ij}`, k:'variable', n:'synaptic weight', u:'1 (often % of baseline strength)', in:['eq4'], d:'Strength of the synapse from presynaptic cell \\(j\\) to postsynaptic cell \\(i\\). In slice experiments it is measured as the amplitude of the postsynaptic current or potential, relative to baseline.'},
  {s:R`\eta`, k:'parameter', n:'learning rate', u:'(unit of w) s² per update', in:['eq4'], d:'Size of the weight change per update for unit rates; positive. Chosen or fitted. Not the noise term \\(\\eta_i\\) of a tuning curve. The plain Hebbian rule has no term that stops growth, so usable models add normalisation or decay.'},
  {s:R`A_{\pm}`, k:'parameter', n:'STDP amplitudes', u:'same as w', in:['eq4'], d:'Largest weight change for near-coincident spikes. \\(A_+>0\\) applies when \\(\\Delta t>0\\) (pre before post, potentiation) and \\(A_-<0\\) when \\(\\Delta t<0\\) (depression). Fitted to paired-spike experiments; depends on synapse type and pairing protocol.'},
  {s:R`\tau_{\pm}`, k:'parameter', n:'STDP time windows', u:'s', in:['eq4'], d:'Decay times of the potentiation (+) and depression (−) branches. Fitted to paired-spike data; of order 10 to 50 ms, with the depression window often the longer.'},
  {s:R`t`, k:'variable', n:'spike time', u:'s', in:['eq4'], d:'Time of a single spike. It enters only through the difference \\(\\Delta t=t_{\\rm post}-t_{\\rm pre}\\).'},

  {s:R`E`, k:'function', n:'network energy (Lyapunov function)', u:'1', in:['eq5'], d:'Scalar function of the network state that never increases under asynchronous updates when the weights are symmetric with zero diagonal. It is not a metabolic or physical energy.'},
  {s:R`w_{ij}`, k:'parameter', n:'symmetric connection weight', u:'1', in:['eq5'], d:'Coupling between units \\(i\\) and \\(j\\), with \\(w_{ij}=w_{ji}\\) and \\(w_{ii}=0\\). Set by the Hebbian outer-product rule from the stored patterns. Real synapses are not symmetric.'},
  {s:R`s_i | s_j`, k:'variable', n:'state of unit i or j', u:'1', in:['eq5'], d:'Binary, \\(+1\\) for active and \\(-1\\) for inactive. The factor one half in the energy corrects for counting each pair twice. Not the stimulus \\(s(t)\\).'},
  {s:R`N`, k:'parameter', n:'number of units', u:'1', in:['eq5'], d:'Size of the network. The limit of about \\(0.138N\\) patterns holds for random uncorrelated patterns, Hebbian weights, large \\(N\\) and a small tolerated error rate in recall.'},

  {s:R`v`, k:'variable', n:'decision variable (accumulated evidence)', u:'evidence unit (arbitrary scale)', in:['eq6'], d:'Running evidence for one alternative over the other, starting near 0. Its scale is not identifiable from behaviour, so one parameter (usually \\(\\sigma\\)) is fixed by convention. In the behavioural literature \\(v\\) often denotes the drift rate instead.'},
  {s:R`\mu`, k:'parameter', n:'drift rate', u:'evidence unit s⁻¹', in:['eq6'], d:'Mean rate at which evidence accumulates; its sign gives the favoured alternative and its size the quality of the stimulus. Fitted to choices and response times together. Adding a leak term gives the Ornstein–Uhlenbeck variant, for which the optimality result does not hold.'},
  {s:R`\sigma`, k:'parameter', n:'noise strength', u:'evidence unit s⁻¹ᐟ²', in:['eq6'], d:'Amplitude of the momentary noise in the evidence. Usually fixed at 0.1 or 1 to set the scale of \\(v\\); without this convention parameter values from different papers cannot be compared.'},
  {s:R`\xi`, k:'variable', n:'white noise', u:'s⁻¹ᐟ²', in:['eq6'], d:'Gaussian, zero mean, \\(\\langle\\xi(t)\\xi(t\')\\rangle=\\delta(t-t\')\\), hence the unit. Read as an Itô increment, \\(\\xi\\,dt=dB\\) with \\(B\\) a Wiener process.'},
  {s:R`a`, k:'parameter', n:'decision bound', u:'evidence unit', in:['eq6'], d:'A choice is made when \\(v\\) first reaches \\(+a\\) or \\(-a\\); the sign gives the choice. Fitted; a larger \\(a\\) means slower and more accurate decisions. Many papers place the bounds at 0 and \\(a\\), so their \\(a\\) is twice this one.'},

  {s:R`Y`, k:'variable', n:'measured time series', u:'% signal change or scanner units', in:['eq7'], d:'Column of the BOLD signal in one voxel, one entry per scan. The model is fitted separately in every voxel.'},
  {s:R`X`, k:'parameter', n:'design matrix', u:'1', in:['eq7'], d:'One row per scan and one column per regressor: task events convolved with the haemodynamic response function, plus nuisance terms such as head motion and drift. Specified by the analyst before the fit.'},
  {s:R`\beta`, k:'parameter', n:'regression coefficients', u:'units of Y per unit regressor', in:['eq7'], d:'Response amplitude for each column of \\(X\\), estimated by (generalised) least squares. Contrasts of its components are what statistical maps display.'},
  {s:R`\epsilon`, k:'variable', n:'residual', u:'same as Y', in:['eq7'], d:'Part of the signal not explained by the model, taken as zero-mean Gaussian. fMRI residuals are correlated in time, which must be modelled for valid standard errors.'},

  {s:R`\mathbf{r}`, k:'variable', n:'population activity vector', u:'s⁻¹ (spikes per second)', d:'Firing rates of all \\(N\\) recorded neurons at one time, one component per neuron. In practice spike counts smoothed or binned over tens of milliseconds.'},
  {s:R`\bar{\mathbf{r}}`, k:'parameter', n:'mean activity vector', u:'s⁻¹ (spikes per second)', in:['ax3'], d:'Average of \\(\\mathbf{r}(t)\\) over time and conditions, subtracted before the low-dimensional fit.'},
  {s:R`U`, k:'parameter', n:'loading matrix', u:'1', in:['ax3'], d:'\\(N\\times d\\) matrix whose columns span the subspace holding most of the variance, usually orthonormal. Estimated by principal component or factor analysis. It is defined only up to a rotation of the latent axes.'},
  {s:R`\mathbf{z}`, k:'variable', n:'latent state', u:'s⁻¹ (spikes per second) for orthonormal U', in:['ax3'], d:'The \\(d\\) coordinates of the population activity within the subspace. Inferred from the recording, not measured directly.'},
  {s:R`d`, k:'parameter', n:'latent dimensionality', u:'1', in:['ax3'], d:'Number of components of \\(\\mathbf{z}\\). Estimated from explained variance or cross-validated prediction, typically 5 to 20 in trained tasks. The estimate grows with task complexity and with the number of cells recorded.'},
  {s:R`N`, k:'parameter', n:'number of recorded neurons', u:'1', in:['ax3'], d:'Size of the simultaneously recorded sample, about 10² to 10⁵. It is not the number of neurons in the circuit.'},

  {s:R`\theta`, k:'variable', n:'stimulus or movement direction', u:'rad (often quoted in degrees)', in:['ax4'], d:'Angle on the full circle. The cosine form has one peak per 360 degrees; for orientation, which repeats every 180 degrees, the argument must be doubled.'},
  {s:R`b_i`, k:'parameter', n:'baseline rate', u:'s⁻¹ (spikes per second)', in:['ax4'], d:'Mean rate averaged over all directions. Fitted per neuron. The rate stays non-negative only if \\(b_i\\ge m_i\\), otherwise the curve must be rectified.'},
  {s:R`m_i`, k:'parameter', n:'modulation depth', u:'s⁻¹ (spikes per second)', in:['ax4'], d:'Half the difference between the largest and smallest mean rate, non-negative. Fitted per neuron. It is an amplitude, not a tuning width.'},
  {s:R`\theta_i`, k:'parameter', n:'preferred direction angle of neuron i', u:'rad (often quoted in degrees)', in:['ax4'], d:'Direction at which the fitted curve peaks; the angle of the unit vector \\(\\mathbf{c}_i\\) in the population vector.'},
  {s:R`\eta_i`, k:'variable', n:'trial-to-trial noise', u:'s⁻¹ (spikes per second)', in:['ax4'], d:'Zero-mean deviation of the rate on a single trial from the tuning curve. Its variance usually grows with the mean rate, and it is correlated between neurons. Not the learning rate \\(\\eta\\).'},

  {s:R`T`, k:'parameter', n:'counting window', u:'s', in:['ax5'], d:'Length of the interval in which spikes are counted, here 50 to 200 ms. Chosen by the analyst: longer windows reduce counting noise and lose temporal detail.'},
  {s:R`\delta`, k:'function', n:'Dirac delta', u:'s⁻¹', in:['ax5'], d:'Represents one spike as a unit-area pulse, so that its integral over the window counts spikes.'},
  {s:R`\tau`, k:'variable', n:'integration time', u:'s', in:['ax5'], d:'Dummy variable running over the counting window from \\(t\\) to \\(t+T\\).'},
  {s:R`t_k`, k:'variable', n:'time of the k-th spike', u:'s', in:['ax5'], d:'Recorded spike times of the cell being counted; \\(k\\) labels spikes in order and strictly also depends on the neuron \\(i\\).'},

  {s:R`\hat{s}`, k:'variable', n:'decoded stimulus or variable', u:'unit of the decoded variable', in:['ax6'], d:'Estimate of an external variable, for example position or velocity, computed from the population activity on one trial. The hat marks an estimate.'},
  {s:R`\mathbf{w} | \mathbf{w}^{\top}`, k:'parameter', n:'readout weights', u:'decoded unit × s', in:['ax6'], d:'One weight per neuron, fitted by regression on training data; \\(\\top\\) is the transpose, so \\(\\mathbf{w}^{\\top}\\mathbf{r}\\) is a weighted sum. A decoder weight, not a synaptic weight.'}
],

cogsci: [
  {s:R`P`, k:'function', n:'probability', u:'1', in:['eq1'], d:'Degree of belief of the modelled reasoner: \\(P(h)\\) is the prior, \\(P(d\\mid h)\\) the likelihood and \\(P(h\\mid d)\\) the posterior. The bar reads "given". The prior is usually fitted or assumed, seldom measured independently.'},
  {s:R`h`, k:'variable', n:'hypothesis', u:'1', in:['eq1'], d:'One candidate explanation, such as a word meaning or a scene layout, from a discrete set of mutually exclusive alternatives that is assumed to be exhaustive.'},
  {s:R`h^{'}`, k:'index', n:'hypothesis summed over', in:['eq1'], d:'Runs over every hypothesis in the set, including \\(h\\). The sum is the total probability of the data and normalises the posterior. For continuous hypotheses it becomes an integral.'},
  {s:R`d`, k:'variable', n:'observed data', u:'1', in:['eq1'], d:'The evidence available to the reasoner, such as a sensory input or a set of examples. Held fixed while \\(h\\) varies. Not a differential and not an effect size.'},

  {s:R`\hat{s}`, k:'variable', n:'combined estimate', u:'unit of the judged property (mm for size)', in:['eq2'], d:'Minimum-variance unbiased linear combination of the two cues. Its variance is \\(\\sigma_1^2\\sigma_2^2/(\\sigma_1^2+\\sigma_2^2)\\), smaller than either alone.'},
  {s:R`s_1 | s_2`, k:'variable', n:'single-cue estimates', u:'unit of the judged property (mm for size)', in:['eq2'], d:'Estimates of the same property from cue 1 and cue 2, for example vision and touch. Assumed unbiased with independent Gaussian errors.'},
  {s:R`\sigma_1 | \sigma_2`, k:'parameter', n:'single-cue noise', u:'unit of the judged property (mm for size)', in:['eq2'], d:'Standard deviation of each cue\'s estimate. Measured from discrimination thresholds with one cue at a time. Each weight carries the variance of the other cue, so the more reliable cue counts for more.'},

  {s:R`d^{'}`, k:'variable', n:'sensitivity (d-prime)', u:'1', in:['eq3'], d:'Distance between signal and noise means in units of their common standard deviation. Estimated as \\(z(\\text{hit rate})-z(\\text{false-alarm rate})\\), with \\(z\\) the inverse normal distribution function. 0 is chance; values above about 4 are hard to estimate because errors become too rare.'},
  {s:R`\mu_S | \mu_N`, k:'parameter', n:'means of the internal response', u:'internal evidence unit', in:['eq3'], d:'Mean internal response on signal trials (S) and noise-only trials (N). Only their difference relative to \\(\\sigma\\) can be recovered from behaviour.'},
  {s:R`\sigma`, k:'parameter', n:'standard deviation of the internal response', u:'internal evidence unit', in:['eq3'], d:'Assumed equal for signal and noise trials. When receiver operating curves show unequal variances, \\(d\'\\) is no longer independent of the criterion.'},
  {s:R`\beta`, k:'variable', n:'response bias (likelihood ratio at the criterion)', u:'1', in:['eq3'], d:'Ratio of the signal to the noise density at the criterion. 1 is unbiased; larger values mean a reluctance to say "yes". The ideal value depends on base rates and payoffs. Not the learning rate \\(\\beta\\) of the conditioning rule.'},
  {s:R`f_S | f_N`, k:'function', n:'probability densities of the internal response', u:'(internal evidence unit)⁻¹', in:['eq3'], d:'Distributions of the internal response on signal and on noise trials, Gaussian with common width in the standard model.'},
  {s:R`x_c`, k:'parameter', n:'criterion', u:'internal evidence unit', in:['eq3'], d:'The observer answers "yes" when the internal response exceeds this value. Set by the observer and moved by instructions, base rates and payoffs.'},

  {s:R`\Delta`, k:'operator', n:'change on one trial', d:'Value after the trial minus value before it.'},
  {s:R`V_i | V_j`, k:'variable', n:'associative strength of cue i or j', u:'same as λ (arbitrary)', in:['eq4','pr7'], d:'Learned prediction of the outcome carried by one cue; negative for a conditioned inhibitor. The sum runs over all cues present on the trial, which is what produces blocking. Not observed directly: it is assumed to be monotonically related to responding.'},
  {s:R`\alpha`, k:'parameter', n:'salience of the cue', u:'1', in:['eq4','pr7'], d:'Learning-rate factor between 0 and 1 for the conditioned stimulus. It strictly belongs to cue \\(i\\) and is written \\(\\alpha_i\\) in the original. Fitted to acquisition curves.'},
  {s:R`\beta`, k:'parameter', n:'learning rate of the outcome', u:'1', in:['eq4','pr7'], d:'Learning-rate factor between 0 and 1 for the unconditioned stimulus, allowed to differ between reinforced and unreinforced trials. Only the product \\(\\alpha\\beta\\) is identifiable from a single cue. Not the bias measure \\(\\beta\\) of signal detection.'},
  {s:R`\lambda`, k:'parameter', n:'maximum strength the outcome supports', u:'arbitrary (sets the scale of V)', in:['eq4','pr7'], d:'Asymptote of learning, larger for a stronger outcome and 0 when the outcome is omitted. The bracket \\(\\lambda-\\sum_jV_j\\) is the prediction error.'},

  {s:R`\mathrm{MT}`, k:'variable', n:'movement time', u:'s (usually reported in ms)', in:['eq5'], d:'Time from the start of the movement to arrival at the target. Not reaction time, which ends when the movement starts.'},
  {s:R`a`, k:'parameter', n:'intercept', u:'s', in:['eq5'], d:'Time extrapolated to zero index of difficulty. Fitted by regression per person and device; can come out slightly negative.'},
  {s:R`b`, k:'parameter', n:'time per bit of difficulty', u:'s bit⁻¹', in:['eq5'], d:'Slope of movement time against index of difficulty; positive. Fitted per device and limb, of order 0.1 s per bit for hand pointing.'},
  {s:R`D`, k:'variable', n:'distance to the target', u:'m', in:['eq5'], d:'From the starting point to the centre of the target. Often written \\(A\\), for amplitude.'},
  {s:R`W`, k:'variable', n:'target width', u:'m', in:['eq5'], d:'Measured along the direction of movement. The logarithm \\(\\log_2(2D/W)\\) is the index of difficulty in bits; other versions use \\(\\log_2(D/W+1)\\), and slopes from the two forms are not interchangeable.'},

  {s:R`\mathrm{RT}`, k:'variable', n:'reaction time', u:'s (usually reported in ms)', in:['eq6','pr2'], d:'Time from the onset of the probe to the key press, averaged over correct trials.'},
  {s:R`a`, k:'parameter', n:'intercept (encoding, decision and response)', u:'s (usually reported in ms)', in:['eq6','pr2'], d:'Time taken by all stages that do not depend on set size. Regression intercept, about 400 ms in Sternberg\'s 1966 data.'},
  {s:R`b`, k:'parameter', n:'time per item', u:'s per item (usually ms per item)', in:['eq6','pr2'], d:'Slope of reaction time against set size, about 38 ms per item for digits. Read as the duration of one comparison only if scanning is serial and exhaustive, which the slope alone does not establish.'},
  {s:R`N`, k:'variable', n:'memory set size', u:'items', in:['eq6','pr2'], d:'Number of items held in memory on the trial, 1 to 6 in the original experiment. Set by the experimenter.'},
  {s:R`\mathrm{ms/item}`, k:'label', n:'milliseconds per item', u:'ms per item', in:['pr2'], d:'Unit of the slope \\(b\\): added reaction time for each further item in the memory set.'},

  {s:R`s | s_t | s_{t+1}`, k:'variable', n:'representational state', u:'1', in:['ax2'], d:'Internal state at step \\(t\\) and at the next step. It is a structured object, such as a symbol structure or activation vector, not a number; steps are discrete and not tied to clock time.'},
  {s:R`F`, k:'function', n:'transition function', u:'1', in:['ax2'], d:'The computation: it gives the next state from the present state and input. The commitment is that \\(F\\) acts on the form of the representation. It may be stochastic in probabilistic models.'},
  {s:R`i_t`, k:'variable', n:'input at step t', u:'1', in:['ax2'], d:'Information entering the system at step \\(t\\), already coded in a form that \\(F\\) can use.'},
  {s:R`\succ`, k:'operator', n:'is the level above', in:['ax3'], d:'Orders Marr\'s levels of explanation from more to less abstract. It carries no numerical meaning and does not assert that one level is derivable from another. Not the strict preference relation of economics.'},
  {s:R`M`, k:'label', n:'mental kind', in:['ax6'], d:'A type of mental state picked out by its functional role, for example pain or a belief that it is raining.'},
  {s:R`P_1 | P_2 | P_i`, k:'label', n:'physical realisers', in:['ax6'], d:'Different types of physical state, each sufficient for \\(M\\) in some system. The list is open-ended. Not probabilities.'},

  {s:R`r`, k:'variable', n:'correlation coefficient of the linear fit', u:'1', in:['pr1'], d:'Pearson correlation between mean reaction time and angular difference, between −1 and 1. It is computed on condition means averaged over trials and is much higher than for single trials.'},
  {s:R`s`, k:'label', n:'second', u:'s', in:['pr1'], d:'Unit of time. The rate in degrees per second is the reciprocal of the slope in ms per degree: \\(1000/17\\approx59\\).'},
  {s:R`\sigma_{V} | \sigma_{H} | \sigma_{VH}`, k:'variable', n:'noise of visual, haptic and combined estimates', u:'mm (size judgements)', in:['pr6'], d:'Standard deviations with vision alone (V), touch alone (H) and both together (VH). \\(\\sigma_V\\) and \\(\\sigma_H\\) are measured in single-cue sessions; \\(\\sigma_{VH}\\) is then predicted. The inverse variance \\(\\sigma^{-2}\\) is called reliability, and reliabilities add.'}
],

psych: [
  {s:R`X`, k:'variable', n:'observed score', u:'score units of the test', d:'The score a person actually obtains on a test, a random variable over people and occasions.'},
  {s:R`T`, k:'variable', n:'true score', u:'score units of the test', in:['eq1','ax2'], d:'Expected observed score of a person over hypothetical independent repetitions of the same test. It is defined by the test and is not the same as standing on the underlying construct.'},
  {s:R`E`, k:'variable', n:'measurement error', u:'score units of the test', in:['eq1','ax2'], d:'Observed score minus true score; zero mean and uncorrelated with \\(T\\). It covers random error only: a constant bias is absorbed into \\(T\\).'},
  {s:R`\rho_{XX'} | \rho_{YY'}`, k:'parameter', n:'reliability', u:'1', d:'Share of observed-score variance due to true scores, between 0 and 1. The prime marks a parallel form of the same test: the reliability is the correlation between two such forms. Estimated by retesting, parallel forms or internal consistency, and specific to the population tested.'},
  {s:R`\sigma_T | \sigma_E`, k:'parameter', n:'standard deviations of true score and error', u:'score units of the test', in:['eq1'], d:'Taken over the population of people. \\(\\sigma_E\\) is the standard error of measurement. \\(\\sigma_T\\) falls in a homogeneous sample, and reliability with it.'},

  {s:R`\mathbf{X}`, k:'variable', n:'vector of observed measures', u:'score units, or 1 if standardised', in:['eq2'], d:'One person\'s scores on \\(p\\) measures, centred so that each has zero mean.'},
  {s:R`\Lambda`, k:'parameter', n:'factor loading matrix', u:'score units per factor SD, or 1 if standardised', in:['eq2'], d:'\\(p\\times m\\) matrix giving the regression of each of the \\(p\\) measures on each of the \\(m\\) factors. Estimated from the covariance matrix and determined only up to a rotation, unless some loadings are fixed in advance.'},
  {s:R`\mathbf{F}`, k:'variable', n:'latent factors', u:'1 (standardised)', in:['eq2'], d:'One person\'s \\(m\\) factor scores, with \\(m\\) smaller than \\(p\\). Unobserved, with zero mean and usually unit variance by convention.'},
  {s:R`\vec{\varepsilon}`, k:'variable', n:'unique parts', u:'same as X', in:['eq2'], d:'Part of each measure not shared through the factors: specific variance plus random error. Zero mean and uncorrelated with \\(\\mathbf{F}\\).'},
  {s:R`\Sigma`, k:'parameter', n:'covariance matrix of the measures', u:'(score units)², or 1 if standardised', in:['eq2'], d:'\\(p\\times p\\) matrix implied by the model and fitted to the sample covariance or correlation matrix. Not a summation sign here.'},
  {s:R`\Phi`, k:'parameter', n:'factor covariance matrix', u:'1', in:['eq2'], d:'\\(m\\times m\\); with unit-variance factors it holds the correlations between factors. The identity matrix for orthogonal factors.'},
  {s:R`\Psi`, k:'parameter', n:'unique covariance matrix', u:'same as Σ', in:['eq2'], d:'Covariance of \\(\\vec{\\varepsilon}\\), normally diagonal: once the factors are held fixed the measures are uncorrelated.'},

  {s:R`P`, k:'function', n:'probability', u:'1', d:'Probability of the event in brackets. In the item response model it is conditional on ability and difficulty; in the Bayes factor \\(P(D\\mid H)\\) is the marginal likelihood of the data under a hypothesis.'},
  {s:R`X_{ij}`, k:'variable', n:'response of person i to item j', u:'1', in:['eq3'], d:'1 for a correct or endorsed response, 0 otherwise. Responses are assumed independent once \\(\\theta_i\\) is given.'},
  {s:R`\theta_i`, k:'parameter', n:'ability (trait level) of person i', u:'logit', in:['eq3'], d:'Position on the latent scale, any real number and mostly between −3 and 3. Estimated jointly with the item difficulties. The zero of the scale is arbitrary and is fixed by convention, for example mean item difficulty 0.'},
  {s:R`b_j`, k:'parameter', n:'difficulty of item j', u:'logit', in:['eq3'], d:'Ability at which the probability of success is one half; higher means harder. Estimated from the response matrix. The Rasch model gives all items the same discrimination.'},

  {s:R`d`, k:'variable', n:"Cohen's d (standardised mean difference)", u:'1', in:['eq4','pr4','pr5'], d:'Difference between two group means in units of the pooled standard deviation. Its sign follows the order of subtraction. In small samples it overestimates slightly, which Hedges\' correction removes. Not the correlation \\(r\\); for equal groups \\(r=d/\\sqrt{d^2+4}\\).'},
  {s:R`\bar{x}_1 | \bar{x}_2`, k:'variable', n:'sample means of groups 1 and 2', u:'measurement units', in:['eq4'], d:'Mean of the outcome in each group, usually treatment and control.'},
  {s:R`s_{\rm pooled}`, k:'variable', n:'pooled standard deviation', u:'measurement units', in:['eq4'], d:'Square root of the average of the two sample variances, weighted by their degrees of freedom \\(n_1-1\\) and \\(n_2-1\\). It describes the spread of individuals, not the precision of the means.'},
  {s:R`\beta`, k:'parameter', n:'type II error rate', u:'1', in:['eq4'], d:'Probability of missing a true effect of a stated size at a stated sample size and significance level. Conventionally planned at 0.2. Not a regression coefficient.'},

  {s:R`\mathrm{BF}_{10}`, k:'variable', n:'Bayes factor for H₁ over H₀', u:'1', in:['eq5'], d:'Positive ratio; above 1 the data favour \\(H_1\\), below 1 they favour \\(H_0\\). The subscript order matters: \\(\\mathrm{BF}_{01}=1/\\mathrm{BF}_{10}\\). It multiplies the prior odds and is not itself the odds that \\(H_1\\) is true.'},
  {s:R`D`, k:'variable', n:'observed data', u:'1', in:['eq5'], d:'The full data set, held fixed while the hypotheses are compared.'},
  {s:R`H_1 | H_0`, k:'label', n:'alternative and null hypotheses', in:['eq5'], d:'\\(H_0\\) usually sets the effect to zero; \\(H_1\\) must include a prior distribution over effect sizes, and the Bayes factor depends on that prior.'},

  {s:R`h^2_{\rm twin}`, k:'variable', n:'twin estimate of heritability', u:'1', in:['eq6'], d:'Share of trait variance attributed to genetic differences in the population studied (Falconer\'s formula). Assumes equally similar environments for both twin types, additive gene action and random mating. It says nothing about an individual or about differences between groups.'},
  {s:R`r_{MZ} | r_{DZ}`, k:'variable', n:'twin correlations', u:'1', in:['eq6'], d:'Correlation of the trait between members of identical (monozygotic, MZ) and fraternal (dizygotic, DZ) pairs. The factor 2 arises because fraternal twins share on average half of the segregating genetic variants.'},

  {s:R`\psi`, k:'variable', n:'sensation magnitude', u:'arbitrary subjective unit', in:['eq7'], d:'Perceived intensity. In Stevens\'s law it is obtained by direct magnitude estimation; in Fechner\'s law it is built by adding up just-noticeable differences. The two procedures need not measure the same quantity.'},
  {s:R`k`, k:'parameter', n:'scale factor', u:'arbitrary; differs between the two laws', in:['eq7'], d:'Set by the choice of subjective unit, so it is fitted and has no meaning of its own. The \\(k\\) in the two laws is not the same constant.'},
  {s:R`\phi`, k:'variable', n:'stimulus intensity', u:'physical unit, or multiples of threshold', in:['eq7'], d:'Physical magnitude of the stimulus. In the logarithmic law it must be the ratio to the absolute threshold, \\(\\phi/\\phi_0\\), for the logarithm to be defined and for sensation to be zero at threshold.'},
  {s:R`\phi^{a}`, k:'variable', n:"stimulus intensity raised to Stevens's exponent", u:'(physical unit)ᵃ', in:['eq7'], d:'The exponent \\(a\\) is a dimensionless parameter fitted for each sensory quality as a slope on log–log axes: about 0.33 for brightness, 0.6 for loudness and 3.5 for electric shock. Below 1 the scale is compressive, above 1 expansive.'},

  {s:R`\mathbb{E}`, k:'operator', n:'expectation', in:['ax2'], d:'Mean over the population of people and over repeated testing. Not the error score \\(E\\).'},
  {s:R`\mathrm{Cov}`, k:'operator', n:'covariance', in:['ax2'], d:'\\(\\mathrm{Cov}(T,E)=\\mathbb{E}[TE]-\\mathbb{E}[T]\\,\\mathbb{E}[E]\\), taken over the population. Zero means uncorrelated, which is weaker than independent.'},
  {s:R`M`, k:'label', n:'a psychological measure', in:['ax3'], d:'The test or instrument whose validity is in question.'},
  {s:R`\rho_{XY}`, k:'variable', n:'correlation between observed measures', u:'1', in:['ax4'], d:'Correlation in the population between the observed scores \\(X\\) and \\(Y\\) of two tests. The bound applies to its absolute value and assumes uncorrelated errors; a sample correlation can exceed it by chance.'},
  {s:R`\hat\theta_{\text{sample}}`, k:'variable', n:'effect estimated in the sample', u:'unit of the effect', in:['ax5'], d:'Any estimated quantity, such as a mean difference or correlation, computed from the people actually tested. The arrow states the assumed inference, not a proven limit. Not the ability \\(\\theta_i\\).'},
  {s:R`\theta_{\text{population}}`, k:'parameter', n:'effect in the target population', u:'unit of the effect', in:['ax5'], d:'Value of the same quantity in the population the claim is about, here implicitly all people. Larger samples from a narrow group do not bring the estimate closer to it.'},
  {s:R`x_{i,t}`, k:'variable', n:'score of person i on occasion t', u:'score units', in:['ax7'], d:'One measurement. The left side averages over occasions for one fixed person, the right side over people on one fixed occasion.'},
  {s:R`T`, k:'parameter', n:'number of occasions', u:'1', in:['ax7'], d:'How many times each person is measured. Not the true score.'},
  {s:R`N`, k:'parameter', n:'number of people', u:'1', in:['ax7'], d:'Sample size on one occasion. Ergodicity requires the two averages to agree as \\(T\\) and \\(N\\) grow, and requires the same of variances and covariances, which is the part that usually fails.'},

  {s:R`n`, k:'parameter', n:'sample size', u:'1', in:['pr2'], d:'Number of animals per condition in the original experiment.'},
  {s:R`T_N`, k:'variable', n:'time to perform the task on trial N', u:'s', in:['pr3'], d:'Response time after \\(N-1\\) earlier trials, usually averaged over a block. Averaging over people changes the shape of the curve. Not a true score.'},
  {s:R`a`, k:'parameter', n:'asymptotic time', u:'s', in:['pr3'], d:'Time that remains after unlimited practice. Fitted, non-negative.'},
  {s:R`b`, k:'parameter', n:'reducible time', u:'s', in:['pr3'], d:'Difference between performance on the first trial and the asymptote, so that \\(T_1=a+b\\). Fitted.'},
  {s:R`N`, k:'variable', n:'trial number', u:'1', in:['pr3'], d:'Amount of practice, counted from 1. Not a sample size.'},
  {s:R`c`, k:'parameter', n:'learning exponent', u:'1', in:['pr3'], d:'Rate of improvement on log–log axes; positive, with larger values meaning faster gains. Fitted per task.'},
  {s:R`N`, k:'parameter', n:'total number of participants', u:'1', in:['pr4','pr5'], d:'Summed over all participating laboratories or samples.'},
  {s:R`\mathrm{CI}`, k:'label', n:'confidence interval', in:['pr4'], d:'Interval built by a procedure that covers the true value in 95% of repeated studies. It is not a 95% probability statement about this particular interval. An interval that includes 0 is compatible with no effect.'},
  {s:R`r`, k:'variable', n:'effect size as a correlation', u:'1', in:['pr6'], d:'Original and replication effects converted to a common correlation scale from −1 to 1, with the original effect counted as positive. Values are means over study pairs.'}
],

ling: [
  {s:R`S`, k:'label', n:'sentence', in:['eq1'], d:'Start symbol of the grammar: every derivation begins from it. Not a knowledge state (\\(S_0\\), \\(S_S\\)).'},
  {s:R`N`, k:'label', n:'noun', in:['eq1'], d:'Lexical category, replaced by a word such as "dog". \\(NP\\) is one symbol, the noun phrase, not a product of \\(N\\) and \\(P\\).'},
  {s:R`V`, k:'label', n:'verb', in:['eq1'], d:'Lexical category, replaced by a word such as "sees". \\(VP\\) is one symbol, the verb phrase. This rule covers transitive verbs only.'},
  {s:R`P`, k:'label', n:'phrase (second letter of NP and VP)', in:['eq1'], d:'Marks a constituent built around the category named by the first letter. It does not stand for a preposition or a probability here.'},

  {s:R`\mathrm{Det}`, k:'label', n:'determiner', in:['eq1'], d:'Lexical category, replaced by a word such as "the", "a" or "this". One symbol of three letters.'},

  {s:R`\mathrm{Merge}`, k:'operator', n:'Merge', in:['eq2','ax6'], d:'Takes two syntactic objects and returns the unordered set containing them. Its output can be merged again, which yields unbounded hierarchical structure. Linear order is not part of the result.'},
  {s:R`\alpha | \beta`, k:'variable', n:'syntactic objects', u:'1', in:['eq2','ax6'], d:'Lexical items or the results of earlier applications of Merge. If one is taken from inside the other the operation is internal Merge, that is, movement. Not numbers.'},

  {s:R`f`, k:'function', n:'word frequency', u:'occurrences, or 1 if relative', in:['eq4'], d:'Number of times the word of rank \\(r\\) occurs in a corpus, or its share of all tokens. It depends on corpus size and on what is counted as one word.'},
  {s:R`r`, k:'variable', n:'frequency rank', u:'1', in:['eq4'], d:'Position in the list of word types ordered by decreasing frequency; 1 is the most frequent. Rank and frequency taken from the same corpus have correlated errors, so good practice estimates them from separate halves.'},
  {s:R`\alpha`, k:'parameter', n:'Zipf exponent', u:'1', in:['eq4'], d:'Slope of log frequency against log rank with its sign reversed. Fitted per corpus; close to 1 for common words and usually steeper for rare ones. The exponent of the frequency distribution itself is \\(1+1/\\alpha\\), about 2.'},

  {s:R`H`, k:'function', n:'conditional entropy of the next word', u:'bit', in:['eq5'], d:'Expected surprisal of \\(w_i\\) averaged over all possible continuations: \\(-\\sum_{w}P(w\\mid w_{<i})\\log_2P(w\\mid w_{<i})\\) for a given context. It measures uncertainty before the word is seen, whereas surprisal belongs to the word that occurs.'},
  {s:R`w_i`, k:'variable', n:'word at position i', u:'1', in:['eq5'], d:'The current word in a text; \\(i\\) counts words from the start.'},
  {s:R`w_{<i}`, k:'variable', n:'preceding words', u:'1', in:['eq5'], d:'The context: all words before position \\(i\\). In practice truncated to what the language model can use.'},
  {s:R`P`, k:'function', n:'probability of the word given its context', u:'1', in:['eq5'], d:'Estimated by a language model trained on a corpus, so a surprisal value is relative to that model. Human probabilities are not observed directly; cloze tests approximate them for predictable words.'},

  {s:R`\mathrm{Gen}`, k:'function', n:'candidate generator', u:'1', in:['eq6'], d:'Maps an underlying form (the input) to the set of all possible outputs. The same in every language.'},
  {s:R`\mathrm{Eval}`, k:'function', n:'evaluator', u:'1', in:['eq6'], d:'Selects the candidate that best satisfies the ranked constraints: candidates are compared on the highest constraint first and lower ones only break ties.'},
  {s:R`C_1 | C_2`, k:'label', n:'ranked constraints', in:['eq6'], d:'Universal violable conditions on outputs, numbered from the highest rank. The sign \\(\\gg\\) means strict domination: one violation of \\(C_1\\) is worse than any number of violations of \\(C_2\\). Not "much greater than".'},

  {s:R`p | t | k`, k:'label', n:'voiceless stops', in:['eq7'], d:'With an asterisk, reconstructed Proto-Indo-European consonants (left of the first arrow). Without one, their appearance as the Germanic outcomes of older *b, *d, *g (right of the second arrow).'},
  {s:R`f | \theta | h`, k:'label', n:'Germanic voiceless fricatives', in:['eq7'], d:'Outcomes of *p, *t, *k, in that order; \\(\\theta\\) is the sound of English "th" in "three". Compare Latin "pater", "tres", "cornu" with English "father", "three", "horn". Verner\'s law covers the cases where the result is voiced.'},
  {s:R`b | d | g`, k:'label', n:'voiced stops of Proto-Indo-European', in:['eq7'], d:'Reconstructed plain voiced consonants that became voiceless in Germanic: compare Latin "decem" with English "ten". The third series, *bh, *dh, *gh, is not shown on this line.'},

  {s:R`S_S`, k:'label', n:'steady state', in:['ax2','ax4'], d:'The mature internal grammar (I-language) of one speaker, reached at the end of acquisition. It is a state of an individual, not a language community and not a sentence.'},
  {s:R`S_0`, k:'label', n:'initial state', in:['ax4'], d:'State of the language faculty before any linguistic experience, taken as common to the species. Universal Grammar is the theory of this state. The arrow stands for acquisition, driven by the speech the child hears.'},

  {s:R`n`, k:'parameter', n:'sample size of the 1989 study', u:'1', in:['pr4'], d:'Number of Chinese- and Korean-speaking immigrants to the United States who were tested.'},
  {s:R`N`, k:'parameter', n:'sample size of the 2018 study', u:'1', in:['pr4'], d:'Number of respondents to the online grammar test, native and non-native speakers together. Not the category noun.'},
  {s:R`h`, k:'label', n:'Hittite consonant written ḫ', in:['pr6'], d:'Transliteration (h with a breve or dot below) of the cuneiform consonant identified with the reconstructed laryngeal *h₂. The subscript numbers the three reconstructed laryngeals and is not a quantity.'}
],

econ: [
  {s:R`U`, k:'function', n:'utility function', u:'1 (ordinal; no unit)', in:['eq1'], d:'Assigns a number to each bundle so that preferred bundles get larger numbers. Any increasing transformation represents the same preferences, so only the ordering and the ratio of partial derivatives have meaning.'},
  {s:R`x`, k:'variable', n:'consumption bundle', u:'quantity of each good', d:'Vector of quantities with one non-negative component per good. \\(x\\), \\(y\\) and \\(z\\) on this sheet name different bundles.'},
  {s:R`x_i | x_j`, k:'variable', n:'quantity of good i or j', u:'units of the good (per period)', in:['eq1'], d:'Component of the bundle. The marginal condition holds for goods consumed in positive amounts; at a corner it becomes an inequality.'},
  {s:R`p`, k:'parameter', n:'price vector', u:'currency per unit of each good', in:['eq1'], d:'One positive price per good, taken as given by the consumer. \\(p\\cdot x\\) is total expenditure.'},
  {s:R`p_i | p_j`, k:'parameter', n:'price of good i or j', u:'currency per unit of the good', in:['eq1','pr2'], d:'Only relative prices matter for choice: scaling all prices and income together changes nothing.'},
  {s:R`m`, k:'parameter', n:'income (budget)', u:'currency (per period)', in:['eq1'], d:'Largest total expenditure available. The constraint binds if preferences are locally non-satiated.'},

  {s:R`U`, k:'function', n:'expected utility of a lottery', u:'1 (cardinal; no unit)', in:['eq2'], d:'Ranks lotteries. Unique up to adding a constant and multiplying by a positive number, so ratios of utility differences have meaning.'},
  {s:R`L | L^{'} | L^{''}`, k:'variable', n:'lottery', u:'1', in:['eq2','ax5'], d:'A probability distribution over outcomes with stated (objective) probabilities. Primes name different lotteries and are not derivatives. \\(\\alpha L+(1-\\alpha)L\'\'\\) is the compound lottery that yields \\(L\\) with probability \\(\\alpha\\).'},
  {s:R`p_i`, k:'parameter', n:'probability of outcome i', u:'1', in:['eq2'], d:'Between 0 and 1, summing to 1 over the outcomes. Not a price in this formula.'},
  {s:R`u`, k:'function', n:'utility of an outcome (Bernoulli function)', u:'1 (cardinal; no unit)', in:['eq2'], d:'Defined on sure outcomes. Its curvature expresses risk attitude: concave means risk averse. Elicited from choices between lotteries.'},
  {s:R`x_i`, k:'variable', n:'outcome i', u:'currency or other prize', in:['eq2'], d:'Result received with probability \\(p_i\\); in expected-utility applications normally final wealth, not the gain or loss.'},

  {s:R`p^{*}`, k:'variable', n:'equilibrium price vector', u:'units of the numéraire per unit of each good', in:['eq3'], d:'Prices at which planned demands and supplies are compatible in all markets at once. Determined only up to a common scale factor, so one price or their sum is set to 1. The star marks an equilibrium value.'},
  {s:R`z_i`, k:'function', n:'excess demand of agent i', u:'quantity of each good', in:['eq3'], d:'Vector over goods: what agent \\(i\\) wants at the given prices minus what the agent owns or supplies. The sum runs over agents, so the condition states that every market clears. Here \\(i\\) labels agents, whereas in the consumer problem it labels goods. Goods in excess supply can also occur in equilibrium if their price is zero.'},

  {s:R`i`, k:'index', n:'player', in:['eq4'], d:'Runs over all players of the game. In other formulas on this sheet the subscript \\(i\\) labels goods, outcomes, agents or assets.'},
  {s:R`u_i`, k:'function', n:'payoff of player i', u:'1 (cardinal; no unit)', in:['eq4'], d:'Expected utility of player \\(i\\) as a function of the strategies of all players. Payoffs of different players are not comparable.'},
  {s:R`s_i`, k:'variable', n:'strategy of player i', u:'1', in:['eq4'], d:'Any available strategy, a complete plan of action; the inequality must hold for every such \\(s_i\\). Mixed strategies (probability distributions over actions) are allowed and are needed for general existence.'},
  {s:R`s_i^{*} | s_{-i}^{*}`, k:'variable', n:'equilibrium strategies', u:'1', in:['eq4'], d:'Strategy of player \\(i\\) and the list of strategies of all other players (subscript \\(-i\\), "not \\(i\\)") in the equilibrium profile. The minus sign is a label, not arithmetic.'},

  {s:R`v`, k:'function', n:'value function of prospect theory', u:'1 (no unit)', in:['eq5'], d:'Subjective value of a gain or loss, with \\(v(0)=0\\); concave for gains, convex and steeper for losses. It is applied together with decision weights in place of probabilities, which are not shown here.'},
  {s:R`x`, k:'variable', n:'gain or loss relative to the reference point', u:'currency', in:['eq5'], d:'Positive for gains and negative for losses. The reference point is usually the status quo, and the theory does not say how it is set. Not a bundle and not final wealth.'},
  {s:R`\alpha`, k:'parameter', n:'curvature for gains', u:'1', in:['eq5'], v:R`0.88`, src:'Tversky & Kahneman 1992, median estimate', d:'Exponent between 0 and 1; smaller means faster diminishing sensitivity. Fitted to choices between gambles and variable across people and studies.'},
  {s:R`\beta`, k:'parameter', n:'curvature for losses', u:'1', in:['eq5'], v:R`0.88`, src:'Tversky & Kahneman 1992, median estimate', d:'Exponent between 0 and 1 for the size of losses. Often set equal to \\(\\alpha\\), because otherwise \\(\\lambda\\) depends on the currency unit. Not a discount factor or an asset beta.'},
  {s:R`\lambda`, k:'parameter', n:'loss-aversion coefficient', u:'1 (if α = β)', in:['eq5'], v:R`2.25`, src:'Tversky & Kahneman 1992, median estimate', d:'How much more a loss counts than an equal gain; above 1 means loss aversion. Fitted to choices. The value is a median from one small sample, and later estimates vary widely and are often lower.'},

  {s:R`u^{'}`, k:'function', n:'marginal utility of consumption', u:'(consumption unit)⁻¹', in:['eq6'], d:'Derivative of the period utility function, positive and decreasing in consumption. The prime is a derivative.'},
  {s:R`c_t | c_{t+1}`, k:'variable', n:'consumption in period t and the next', u:'goods per period (real)', in:['eq6'], d:'\\(c_t\\) is chosen now; \\(c_{t+1}\\) is uncertain when viewed from period \\(t\\). In data, real consumption per person, usually of non-durables and services.'},
  {s:R`\beta`, k:'parameter', n:'subjective discount factor', u:'1', in:['eq6'], d:'Weight on next period\'s utility relative to this period\'s, normally a little below 1. Calibrated to observed real interest rates, about 0.96 to 0.99 for annual data. The discount rate is \\(1/\\beta-1\\).'},
  {s:R`r`, k:'variable', n:'real interest rate', u:'1 per period', in:['eq6'], d:'Risk-free real return between \\(t\\) and \\(t+1\\), as a decimal. It is known at \\(t\\), which is why it stands outside the expectation; for a risky asset the return must go inside.'},
  {s:R`\mathbb{E} | \mathbb{E}_t`, k:'operator', n:'expectation', d:'Mean over the possible future outcomes. The subscript \\(t\\), or conditioning on \\(\\mathcal{F}_t\\), means given what is known in period \\(t\\).'},

  {s:R`r_{i,t+1}`, k:'variable', n:'return on asset i over the next period', u:'1 per period', in:['eq7'], d:'Price change plus payout divided by the initial price, for the asset whose beta appears on the right. Unknown at time \\(t\\).'},
  {s:R`\mathcal{F}_t`, k:'set', n:'information available at time t', in:['eq7'], d:'Everything known to the market at \\(t\\); it grows over time. Which information is included separates the weak, semi-strong and strong forms of market efficiency.'},
  {s:R`r_f`, k:'parameter', n:'risk-free rate', u:'1 per period', in:['eq7'], d:'Return known in advance, proxied by short-term government bills over the same period. It must be nominal or real in step with the other returns.'},
  {s:R`\beta_i`, k:'parameter', n:'market beta of asset i', u:'1', in:['eq7'], d:'\\(\\mathrm{Cov}(r_i,r_m)/\\mathrm{Var}(r_m)\\), the exposure to market risk; 1 for the market itself. Estimated by regressing excess returns of the asset on those of the market. Not a discount factor.'},
  {s:R`r_{m,t+1}`, k:'variable', n:'return on the market portfolio', u:'1 per period', in:['eq7'], d:'Return on all risky assets weighted by value. In practice replaced by a broad stock index, so tests of the model are also tests of the proxy (Roll\'s critique). \\(\\mathbb{E}[r_m]-r_f\\) is the market risk premium.'},

  {s:R`X`, k:'set', n:'consumption set', in:['ax1','ax3','ax4'], d:'All bundles the agent could conceivably consume, commonly the non-negative vectors with one component per good. It is not limited by the budget.'},
  {s:R`y | z`, k:'variable', n:'other bundles', u:'quantity of each good', d:'Further elements of the consumption set \\(X\\), compared with \\(x\\). In the convexity axiom \\(z\\) is the bundle that both \\(x\\) and \\(y\\) are at least as good as.'},
  {s:R`\succsim`, k:'operator', n:'weak preference', d:'\\(x\\succsim y\\) reads "\\(x\\) is at least as good as \\(y\\)" for one agent. Indifference is \\(\\succsim\\) in both directions. It is an ordering, not a comparison of numbers.'},
  {s:R`\succ`, k:'operator', n:'strict preference', d:'\\(y\\succ x\\) means \\(y\\succsim x\\) and not \\(x\\succsim y\\).'},
  {s:R`\varepsilon`, k:'variable', n:'distance', u:'that of the metric on X', in:['ax4'], d:'Any positive number, however small. Elsewhere in economics the same letter denotes an elasticity or an error term.'},
  {s:R`B_\varepsilon`, k:'set', n:'ball of radius ε around a bundle', in:['ax4'], d:'All bundles in \\(X\\) closer than \\(\\varepsilon\\) to \\(x\\). The axiom says that some bundle arbitrarily near is strictly better; it does not say that more of every good is better.'},
  {s:R`\alpha`, k:'variable', n:'mixing weight', u:'1', in:['ax5','ax6'], d:'Any number strictly between 0 and 1. In the independence axiom it is a probability, in the convexity axiom a share of each bundle. Not the curvature exponent of prospect theory.'},

  {s:R`h_i | h_j`, k:'function', n:'compensated (Hicksian) demand for good i or j', u:'units of the good (per period)', in:['pr2'], d:'Cheapest quantity that reaches a fixed utility level at given prices, so the derivatives exclude income effects. Not observed: recovered from ordinary demand and income responses through the Slutsky equation.'},
  {s:R`\gamma`, k:'parameter', n:'coefficient of relative risk aversion', u:'1', in:['pr3'], d:'\\(-c\\,u\'\'(c)/u\'(c)\\), constant for power utility \\(u=c^{1-\\gamma}/(1-\\gamma)\\). Values of about 1 to 10 are usually considered plausible. With power utility it is also the inverse of the elasticity of intertemporal substitution.'}
],

socio: [
  {s:R`C_B`, k:'function', n:'betweenness centrality', u:'1', in:['eq1'], d:'How often node \\(v\\) lies on shortest paths between other nodes; zero or positive. As written it is not normalised and grows with network size. In undirected networks each pair is counted once, or twice if ordered pairs are summed, so check the software.'},
  {s:R`v`, k:'index', n:'node (person or organisation) being scored', in:['eq1'], d:'A vertex of the network. The sum runs over all pairs \\(s\\), \\(t\\) of other nodes, both different from \\(v\\).'},
  {s:R`\sigma_{st}`, k:'variable', n:'number of shortest paths from s to t', u:'1', in:['eq1'], d:'\\(\\sigma_{st}\\) counts all shortest paths between nodes \\(s\\) and \\(t\\), and \\(\\sigma_{st}(v)\\) those passing through \\(v\\). Pairs with no connecting path contribute zero. Not a standard deviation.'},
  {s:R`C`, k:'variable', n:'global clustering coefficient (transitivity)', u:'1', in:['eq1'], d:'Share of connected triples (one node tied to two others) that close into a triangle, from 0 to 1; the factor 3 appears because each triangle contains three triples. It differs from the average of the local clustering coefficients.'},

  {s:R`P`, k:'function', n:'degree distribution', u:'1', in:['eq2'], d:'Fraction of nodes that have degree \\(k\\). The power law is claimed for large \\(k\\) only, above a lower cut-off that has to be estimated.'},
  {s:R`k`, k:'variable', n:'degree', u:'1', in:['eq2'], d:'Number of ties of a node. In directed networks incoming and outgoing ties have separate distributions.'},
  {s:R`\gamma`, k:'parameter', n:'degree exponent', u:'1', in:['eq2'], d:'Smaller values mean a heavier tail. Between 2 and 3 the mean degree is finite and the variance diverges with network size. Estimate it by maximum likelihood, not by a straight line on log–log axes. The basic preferential-attachment model gives exactly 3.'},

  {s:R`\tau`, k:'parameter', n:'tolerance threshold', u:'1', in:['eq3','pr3'], d:'Smallest share of like neighbours with which an agent is content, between 0 and 1; about 0.3 means that roughly a third suffices. Expressed through unlike neighbours, the same rule is to move when their share exceeds \\(1-\\tau\\), about 0.7. Assumed in the model, not measured. Empirical tipping points are minority shares of a whole neighbourhood and are a different quantity.'},

  {s:R`G`, k:'variable', n:'Gini coefficient', u:'1', in:['eq4'], d:'0 when all incomes are equal. For \\(n\\) units with non-negative income the maximum is \\((n-1)/n\\), which approaches 1. State whether income is before or after tax and per person or per household, since this shifts the value considerably.'},
  {s:R`x_i | x_j`, k:'variable', n:'income (or wealth) of unit i or j', u:'currency (per year for income)', in:['eq4'], d:'One value per person or household. The double sum runs over all ordered pairs, which is why the denominator contains a factor 2.'},
  {s:R`n`, k:'parameter', n:'number of units', u:'1', in:['eq4'], d:'People or households in the population or sample.'},
  {s:R`\bar x`, k:'variable', n:'mean income', u:'currency (per year for income)', in:['eq4'], d:'Arithmetic mean of the \\(x_i\\). Dividing by it makes the index independent of currency and of proportional growth.'},

  {s:R`N`, k:'variable', n:'number of adopters', u:'people', in:['eq5'], d:'Cumulative number who have adopted by time \\(t\\), between 0 and \\(K\\). A few initial adopters are needed: with \\(N=0\\) nothing happens.'},
  {s:R`t`, k:'variable', n:'time', u:'yr', in:['eq5'], d:'Measured from an arbitrary origin, any unit consistent with \\(\\alpha\\).'},
  {s:R`\alpha`, k:'parameter', n:'rate of spread', u:'yr⁻¹', in:['eq5'], d:'Early exponential growth rate, equal to contacts per unit time multiplied by the chance of adoption per contact. Fitted to the adoption curve. The model has no adoption from outside sources such as advertising; the Bass model adds a term for that.'},
  {s:R`K`, k:'parameter', n:'number of eventual adopters', u:'people', in:['eq5'], d:'Ceiling of the S-curve, the potential market. Fitted, and poorly determined before the curve has passed its midpoint \\(N=K/2\\).'},

  {s:R`P_{ij}`, k:'parameter', n:'transition probability from class i to class j', u:'1', in:['eq6'], d:'Share of children of parents in class \\(i\\) who end up in class \\(j\\). Rows sum to 1. Estimated from a cross-tabulation of parent and child class. Using powers of the matrix for several generations assumes that grandparents have no direct influence.'},
  {s:R`P`, k:'function', n:'conditional probability', u:'1', in:['eq6'], d:'Probability of the child\'s class given the parent\'s class. The index \\(t\\) on class counts generations, not years.'},
  {s:R`i`, k:'index', n:'class of origin', in:['eq6'], d:'Class of the parent, one of a fixed set of categories. Results depend on how many classes are distinguished.'},
  {s:R`j`, k:'index', n:'class of destination', in:['eq6'], d:'Class of the child, in the same set of categories as \\(i\\).'},

  {s:R`n`, k:'parameter', n:'group size', u:'1', in:['eq7'], d:'Number of people in the crowd, all assumed to see everyone else. In a network version it is the number of neighbours.'},
  {s:R`\theta_i`, k:'parameter', n:'activation threshold of person i', u:'1', in:['eq7'], d:'Share of the group that must already be acting before person \\(i\\) joins, between 0 and 1. A threshold of zero marks an instigator, who acts alone; the condition must then be read as "at least" and not "more than". Rarely measured, usually assumed as a distribution.'},

  {s:R`S`, k:'label', n:'social facts or properties', in:['ax6'], d:'The class of properties of groups, institutions and structures.'},
  {s:R`I`, k:'label', n:'individual-level facts', in:['ax6'], d:'Properties of individuals together with their relations and interactions. "Supervenes on" means that there can be no difference in \\(S\\) without some difference in \\(I\\).'},
  {s:R`N`, k:'parameter', n:'number of families randomised', u:'families', in:['pr5'], d:'Sample size of the Moving to Opportunity trial over all assignment groups. Not all families offered a voucher moved.'}
]
};

const CONV_10 = {
sysneuro: [
  {t:'Time and rates', d:'Times enter formulas in seconds although the text quotes milliseconds. Firing rates are in spikes per second, written Hz in much of the literature.'},
  {t:'Weight indices', d:'\\(w_{ij}\\) and \\(W_{ij}\\) run from unit \\(j\\) (presynaptic) to unit \\(i\\) (postsynaptic). Some papers use the opposite order.'},
  {t:'Spike-timing sign', d:'\\(\\Delta t=t_{\\rm post}-t_{\\rm pre}\\). The upper sign in \\(A_\\pm\\) and \\(\\tau_\\pm\\) applies for \\(\\Delta t>0\\) (potentiation), the lower for \\(\\Delta t<0\\), and \\(A_-\\) is negative.'},
  {t:'Vectors and estimates', d:'Bold lower-case letters are vectors with one component per neuron, except \\(\\mathbf{c}_i\\), a direction in physical space, and \\(\\mathbf{z}\\), which has \\(d\\) latent components. A hat marks an estimate, a bar a mean, \\(\\top\\) a transpose, and \\(\\ast\\) in the BOLD formula a convolution in time.'},
  {t:'The letter τ', d:'\\(\\tau\\) is a time lag in the encoding model, a time constant in the network and decision equations, and a dummy variable in the definition of the rate.'},
  {t:'Decision model scale', d:'Bounds are placed symmetrically at \\(\\pm a\\) with the start at 0. Noise is white with \\(\\langle\\xi(t)\\xi(t\')\\rangle=\\delta(t-t\')\\).'}
],
cogsci: [
  {t:'Logarithm', d:'\\(\\log_2\\) is used in Fitts\'s law, so the index of difficulty is in bits and the slope in time per bit.'},
  {t:'Reaction times', d:'Quoted in milliseconds and averaged over correct trials. Slopes are per item or per degree.'},
  {t:'Noise', d:'\\(\\sigma\\) is always a standard deviation, and weights use the variance \\(\\sigma^2\\). Reliability means \\(1/\\sigma^2\\), unlike the reliability coefficient of psychometrics.'},
  {t:'Reused letters', d:'\\(\\beta\\) is a bias in signal detection and a learning rate in conditioning. \\(a\\) and \\(b\\) are a regression intercept and slope, fitted afresh for each task.'},
  {t:'Set inclusion', d:'\\(\\subset\\) between language classes is proper inclusion: every regular language is context-free, but not the reverse. "r.e." is recursively enumerable.'},
  {t:'Discrete steps', d:'\\(\\Delta V\\) is the change per trial, and \\(t\\) in \\(s_t\\) counts processing steps. Neither is clock time.'}
],
psych: [
  {t:'Greek and Latin letters', d:'Greek letters are population or latent quantities and Latin letters sample statistics, with the usual exceptions (\\(T\\), \\(E\\) and \\(\\mathbf{F}\\) are latent). A bar is a sample mean, a hat an estimate, and \\(\\top\\) a transpose.'},
  {t:'Logarithm', d:'\\(\\ln\\) is the natural logarithm. Item response theory uses logits, the natural logarithm of the odds. Some texts multiply \\(\\theta-b\\) by 1.7 to approximate a normal curve; this sheet does not.'},
  {t:'Effect sizes', d:'\\(d\\) is a mean difference in standard-deviation units and \\(r\\) a correlation. The two scales are not interchangeable.'},
  {t:'Error rates', d:'\\(\\beta\\) is the type II error rate. The significance level is 0.05, two-sided, unless stated.'},
  {t:'Factor models', d:'Factors have zero mean and unit variance. Loadings are fixed only up to rotation unless constraints are stated.'},
  {t:'The letter N', d:'\\(N\\) is a number of people, except in the practice law, where it is a trial number.'}
],
ling: [
  {t:'Arrows', d:'In a grammar \\(\\to\\) means "is rewritten as". In sound laws it means "became, over historical time". The long arrow between \\(S_0\\) and \\(S_S\\) stands for acquisition by a child.'},
  {t:'Asterisk', d:'In the sound laws * marks a reconstructed form that is not attested. In syntax examples it marks an ungrammatical string.'},
  {t:'Category names', d:'\\(S\\), \\(NP\\), \\(VP\\), \\(V\\), \\(N\\) and \\(Det\\) (determiner, such as "the") are single symbols. Adjacent symbols are concatenated in order, not multiplied.'},
  {t:'Logarithm', d:'Surprisal and entropy use \\(\\log_2\\) and are in bits. Many papers use natural logarithms (nats); 1 nat is about 1.44 bits.'},
  {t:'Inclusion and ranking', d:'\\(\\subset\\) is proper inclusion between classes of formal languages. \\(\\gg\\) is strict domination between constraints, not a numerical comparison.'},
  {t:'Merge', d:'Braces denote an unordered set, so \\(\\{\\alpha,\\beta\\}=\\{\\beta,\\alpha\\}\\).'}
],
econ: [
  {t:'Meaning of the subscript i', d:'It labels goods in the consumer problem and demand, outcomes in expected utility, agents in general equilibrium, players in games, and assets in asset pricing.'},
  {t:'Stars and minus signs', d:'A star marks an equilibrium value. The subscript \\(-i\\) means "all players except \\(i\\)".'},
  {t:'Primes', d:'In \\(u\'(c)\\) the prime is a derivative; in \\(L\'\\) and \\(L\'\'\\) it names another lottery.'},
  {t:'Utility scales', d:'Consumer utility \\(U(x)\\) is ordinal. Utilities used with probabilities or over time are cardinal: fixed up to a positive scale factor and a constant.'},
  {t:'Returns', d:'Interest rates and returns are decimals per period in formulas and per cent per year in the text. Consumption and the rate in the Euler equation are real, that is, corrected for inflation.'},
  {t:'Reused letters', d:'\\(\\beta\\) is a loss exponent, a discount factor or an asset beta. \\(p\\) is a price, except in expected utility, where it is a probability.'}
],
socio: [
  {t:'Shares', d:'\\(\\tau\\), \\(\\theta_i\\), \\(G\\) and \\(P_{ij}\\) are fractions from 0 to 1, although the text sometimes quotes them in per cent. The sign # means "number of".'},
  {t:'Network formulas', d:'Networks are undirected, without weights, self-ties or multiple ties. Betweenness is not normalised.'},
  {t:'Transition matrix', d:'The first index is the origin and the second the destination, so rows sum to 1. Some authors use the transpose.'},
  {t:'Time step', d:'In the mobility chain one step of \\(t\\) is one generation. In the diffusion equation \\(t\\) is continuous calendar time.'},
  {t:'Reused letters', d:'\\(n\\) and \\(N\\) are defined per formula: population size, group size, number of adopters or number of families.'}
]
};

const SYMREL_10 = {
'neuro>sysneuro': [
  {s:R`\mathbf{x}`, k:'variable', n:'network activation state', u:'1 (or mV)', d:'One component per unit: input before the nonlinearity. Firing rates are \\(\\phi(\\mathbf{x})\\).'},
  {s:R`\mathbf{u}`, k:'variable', n:'external input', u:'same as x', d:'Drive to each unit from outside the recurrent network, prescribed by the task.'},
  {s:R`N`, k:'parameter', n:'number of neurons in the circuit or recording', u:'1', d:'Range over which single-cell models are combined into a rate network.'},
  {s:R`\dot{\mathbf{x}}`, k:'variable', n:'rate of change of the activation state', u:'unit of x per second', d:'Time derivative \\(d\\mathbf{x}/dt\\).'},
  {s:R`\tau`, k:'parameter', n:'unit time constant', u:'s', d:'Effective relaxation time of a unit. The membrane time constant of the cell model is its usual starting value, commonly 10 to 100 ms.'}
],
'info>sysneuro': [
  {s:R`C`, k:'variable', n:'channel capacity', u:'bit per use, or bit s⁻¹', d:'Largest mutual information obtainable by choosing the input distribution \\(p(x)\\), with the channel held fixed. Measured information rates of neurons are lower bounds for a given stimulus ensemble.'},
  {s:R`I`, k:'function', n:'mutual information', u:'bit', d:'Reduction in uncertainty about \\(X\\) obtained by observing \\(Y\\); non-negative and symmetric in its arguments.'},
  {s:R`X`, k:'variable', n:'channel input (stimulus)', u:'stimulus unit', d:'Random variable drawn from the distribution \\(p\\) over which the maximum is taken.'},
  {s:R`Y`, k:'variable', n:'channel output (neural response)', u:'spike count or spike train', d:'Response of the neuron, linked to the stimulus by the conditional distribution \\(p(y\\mid x)\\).'}
],
'netsci>sysneuro': [
  {s:R`\mathbf{x}`, k:'variable', n:'network activation state', u:'1 (or mV)', d:'One component per unit: input before the nonlinearity. Firing rates are \\(\\phi(\\mathbf{x})\\).'},
  {s:R`W`, k:'parameter', n:'connection matrix', u:'1 (synapse counts or tract strengths)', d:'What a connectome supplies: which nodes are linked and how strongly. The dynamics need signed, functional weights, which anatomy alone does not give.'},
  {s:R`\tau`, k:'parameter', n:'unit time constant', u:'s', d:'Relaxation time of a unit. It is not contained in the wiring diagram.'},
  {s:R`\dot{\mathbf{x}}`, k:'variable', n:'rate of change of the activation state', u:'unit of x per second', d:'Time derivative \\(d\\mathbf{x}/dt\\).'}
],
'control>sysneuro': [
  {s:R`\hat{x}_t | \hat{x}_{t+1}`, k:'variable', n:'estimated state of the body', u:'state units (e.g. m, m s⁻¹)', d:'Internal estimate at step \\(t\\) and one-step prediction for \\(t+1\\), for example hand position and velocity. The hat separates the estimate from the true state.'},
  {s:R`A`, k:'parameter', n:'state transition matrix', u:'maps state to state', d:'Predicted passive evolution of the body over one time step. Part of the internal model.'},
  {s:R`B`, k:'parameter', n:'input matrix', u:'state unit per command unit', d:'Predicted effect of a motor command on the state in one step.'},
  {s:R`u_t`, k:'variable', n:'motor command (efference copy)', u:'command units (e.g. N)', d:'Command sent at step \\(t\\); a copy is assumed to reach the estimator.'},
  {s:R`K`, k:'parameter', n:'estimator gain', u:'state unit per sensory unit', d:'Weight given to the sensory prediction error; large when the senses are reliable relative to the internal prediction. In this one-step form it equals \\(A\\) times the usual Kalman filter gain.'},
  {s:R`y_t`, k:'variable', n:'sensory feedback', u:'sensory units', d:'Measured signal at step \\(t\\), noisy and in reality delayed by tens to hundreds of milliseconds.'},
  {s:R`C`, k:'parameter', n:'observation matrix', u:'sensory unit per state unit', d:'Gives the feedback expected for a given state, so that \\(y_t-C\\hat{x}_t\\) is the sensory prediction error.'}
],
'ml>sysneuro': [
  {s:R`\rho`, k:'variable', n:'correlation between dissimilarity matrices', u:'1', d:'Usually a rank (Spearman) correlation over the entries above the diagonal, from −1 to 1. The highest attainable value is limited by noise in the brain data (the noise ceiling).'},
  {s:R`\mathrm{RDM}_{\rm model} | \mathrm{RDM}_{\rm brain}`, k:'variable', n:'representational dissimilarity matrices', u:'1', d:'Square matrices with one row and column per stimulus; each entry is the dissimilarity of the responses to two stimuli, often 1 minus their correlation. One is computed from a network layer and one from recordings.'}
],
'sysneuro>cogsci': [
  {s:R`\delta_t`, k:'variable', n:'temporal-difference prediction error', u:'reward units', d:'Positive when the outcome is better than expected, negative when worse, zero when fully predicted. Compared with phasic dopamine firing relative to baseline.'},
  {s:R`r_t`, k:'variable', n:'reward received at step t', u:'reward units', d:'Scalar reward obtained on leaving state \\(s_t\\); many texts index the same quantity \\(r_{t+1}\\). Not a firing rate.'},
  {s:R`\gamma`, k:'parameter', n:'discount factor', u:'1', d:'Between 0 and 1: present worth of reward expected one step later. Fitted to behaviour or assumed.'},
  {s:R`V`, k:'function', n:'learned state value', u:'reward units', d:'Expected discounted sum of future rewards from a state. It generalises the associative strength of the Rescorla–Wagner rule to predictions over time.'},
  {s:R`s_t | s_{t+1}`, k:'variable', n:'state at step t and the next', u:'1', d:'Situation of the animal as represented by the model, for example the time since a cue.'}
],
'etho>cogsci': [
  {s:R`P`, k:'function', n:'probability of the behaviour under a model', u:'1', d:'Likelihood of the observed behaviour if the rich (representational) or lean (associative) account is true. When the two are nearly equal the observation does not discriminate between them.'}
],
'cogsci>psych': [
  {s:R`r_{xy}`, k:'variable', n:'observed correlation between two measures', u:'1', d:'Correlation of the scores \\(x\\) and \\(y\\) across people. The bound applies to its absolute value.'},
  {s:R`r_{xx} | r_{yy}`, k:'variable', n:'reliabilities of the two measures', u:'1', d:'Sample estimates of the reliabilities \\(\\rho_{XX\'}\\) and \\(\\rho_{YY\'}\\), between 0 and 1.'},
  {s:R`T`, k:'variable', n:'true score', u:'score units of the test', d:'Expected score of a person over repeated testing.'},
  {s:R`E`, k:'variable', n:'measurement error', u:'score units of the test', d:'Observed score minus true score, zero mean and uncorrelated with \\(T\\).'}
],
'prob>psych': [
  {s:R`p`, k:'variable', n:'p-value', u:'1', d:'Probability, if the null hypothesis and all other assumptions hold, of a test statistic at least as extreme as the one observed. It is not the probability that the null hypothesis is true. 0.05 is a convention.'}
],
'psych>econ': [
  {s:R`v`, k:'function', n:'value function of prospect theory', u:'1 (no unit)', d:'Subjective value of a gain or loss relative to a reference point, with \\(v(0)=0\\).'},
  {s:R`x`, k:'variable', n:'gain or loss relative to the reference point', u:'currency', d:'Positive for gains, negative for losses. Not a consumption bundle.'},
  {s:R`\alpha | \beta`, k:'parameter', n:'curvature for gains and for losses', u:'1', v:R`0.88\ \text{(both)}`, src:'Tversky & Kahneman 1992, median estimates', d:'Exponents between 0 and 1 giving diminishing sensitivity away from the reference point. Fitted to choices.'},
  {s:R`\lambda`, k:'parameter', n:'loss-aversion coefficient', u:'1 (if α = β)', v:R`2.25`, src:'Tversky & Kahneman 1992, median estimate', d:'How much more a loss counts than an equal gain. Estimates differ considerably between studies.'}
],
'prob>econ': [
  {s:R`\beta_{IV}`, k:'variable', n:'instrumental-variable estimand', u:'unit of Y per unit of X', d:'Effect of \\(X\\) on \\(Y\\) recovered using only the variation in \\(X\\) that comes from the instrument. If effects differ between people it is an average for those whose \\(X\\) the instrument changes.'},
  {s:R`\mathrm{Cov}`, k:'operator', n:'covariance', d:'Taken over the population; replaced by the sample covariance in estimation.'},
  {s:R`Y`, k:'variable', n:'outcome', u:'outcome unit', d:'The variable to be explained, for example log earnings.'},
  {s:R`X`, k:'variable', n:'treatment or explanatory variable', u:'treatment unit', d:'Possible cause of \\(Y\\), for example years of schooling, suspected of being correlated with \\(\\varepsilon\\). Not the consumption set.'},
  {s:R`Z`, k:'variable', n:'instrument', u:'instrument unit', d:'Variable that shifts \\(X\\) and affects \\(Y\\) only through \\(X\\). It must also be relevant, \\(\\mathrm{Cov}(X,Z)\\neq0\\); that condition can be checked in data, whereas independence from \\(\\varepsilon\\) cannot.'},
  {s:R`\varepsilon`, k:'variable', n:'unobserved causes of the outcome', u:'unit of Y', d:'Error term of the structural equation \\(Y=\\beta X+\\varepsilon\\), not a regression residual. \\(\\perp\\!\\!\\!\\perp\\) means "is independent of".'}
],
'complexity>econ': [
  {s:R`Y`, k:'variable', n:'urban quantity', u:'unit of the indicator', d:'City total, not per person: for example wages, patents, or length of road.'},
  {s:R`Y_0`, k:'parameter', n:'prefactor', u:'unit of Y per (person)^β', d:'Common level for a given year and country, fitted as the intercept on log–log axes.'},
  {s:R`N`, k:'variable', n:'city population', u:'people', d:'Depends on where the city boundary is drawn; metropolitan areas and administrative units give different exponents.'},
  {s:R`\beta | \beta_{\rm socio} | \beta_{\rm infra}`, k:'parameter', n:'scaling exponent', u:'1', d:'Slope of \\(\\ln Y\\) against \\(\\ln N\\) across cities, for socioeconomic outputs and for infrastructure. Above 1 the per-person quantity rises with city size, below 1 it falls. Not a discount factor or an asset beta.'}
],
'game>econ': [
  {s:R`i`, k:'index', n:'player', d:'Runs over all players; \\(-i\\) means everyone except player \\(i\\).'},
  {s:R`u_i`, k:'function', n:'payoff of player i', u:'1 (cardinal; no unit)', d:'Expected utility of player \\(i\\) given all strategies.'},
  {s:R`s_i`, k:'variable', n:'any strategy of player i', u:'1', d:'A complete plan of action, possibly mixed; the inequality must hold for all of them.'},
  {s:R`s_i^* | s_{-i}^*`, k:'variable', n:'equilibrium strategies', u:'1', d:'Strategy of player \\(i\\) and of all other players in the equilibrium profile.'},
  {s:R`v`, k:'variable', n:'average payoff profile of the repeated game', u:'1 (cardinal; no unit)', d:'One payoff per player, averaged per period. It must be feasible, that is, a mixture of payoffs of the stage game. Not the value function of prospect theory.'},
  {s:R`\underline{v}`, k:'parameter', n:'minmax payoff', u:'1 (cardinal; no unit)', d:'Lowest payoff to which the others can hold a player who responds optimally. The theorem requires every player to receive strictly more than this.'},
  {s:R`\delta`, k:'parameter', n:'discount factor of the players', u:'1', d:'Weight on the next period relative to the present one, below 1. The limit \\(\\delta\\to1\\) describes very patient players or very frequent interaction.'}
],
'psych>socio': [
  {s:R`\tau`, k:'parameter', n:'tolerance threshold', u:'1', d:'Smallest share of like neighbours with which an agent is content. Assumed in the model.'}
],
'ling>socio': [
  {s:R`P`, k:'function', n:'probability of using a variant', u:'1', d:'Relative frequency with which a speaker chooses one form of a linguistic variable, such as pronouncing or dropping a final r.'},
  {s:R`f`, k:'function', n:'dependence on social factors', u:'1', d:'Left unspecified here; in practice a logistic regression (variable-rule analysis) fitted to counted tokens.'}
],
'econ>socio': [
  {s:R`\mathrm{DK}`, k:'label', n:'Denmark', d:'Country code. IGE is the intergenerational elasticity: the percentage difference in child income that goes with a one per cent difference in parent income.'},
  {s:R`\mathrm{US}`, k:'label', n:'United States', d:'Country code. Estimates depend on the income measure, the ages observed and the number of years averaged.'}
],
'complexity>socio': [
  {s:R`R | R^{'}`, k:'label', n:'sets of micro rules', d:'Two different specifications of how agents behave. The prime marks an alternative rule set, not a derivative.'},
  {s:R`M`, k:'label', n:'macro pattern', d:'Aggregate outcome generated by the simulation, for example a segregated map. The same \\(M\\) can follow from \\(R\\) and from \\(R\'\\), so observing it does not identify the rules.'}
],
'netsci>socio': [
  {s:R`i | j`, k:'index', n:'two people joined by a tie', d:'Endpoints of one edge. The overlap is the share of their other contacts that they have in common, from 0 to 1.'}
],
'game>socio': [
  {s:R`\pi_i`, k:'variable', n:'payoff of player i', u:'money or tokens', d:'Earnings in one round. Not the number 3.14.'},
  {s:R`e_i`, k:'parameter', n:'endowment of player i', u:'money or tokens', d:'Amount given to the player at the start of the round.'},
  {s:R`c_i | c_j`, k:'variable', n:'contribution to the public good', u:'money or tokens', d:'Chosen by each player, from 0 to the endowment. The sum runs over all \\(n\\) players, including \\(i\\).'},
  {s:R`c_i^*`, k:'variable', n:'equilibrium contribution', u:'money or tokens', d:'Best choice for a player who cares only about own earnings. It is zero because each unit contributed returns only \\(m/n<1\\) to the contributor.'},
  {s:R`m`, k:'parameter', n:'multiplication factor', u:'1', d:'Factor by which total contributions are multiplied before being shared equally. With \\(m>1\\) full contribution is best for the group. Set by the experimenter.'},
  {s:R`n`, k:'parameter', n:'group size', u:'1', d:'Number of players sharing the public good; \\(m/n\\) is the marginal return per person.'}
]
};
