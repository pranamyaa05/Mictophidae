#include "internal.h"

double dm_profile_density(enum DmProfile profile, double radius, double scale, double rho, double alpha) {
    if (!isfinite(radius) || !isfinite(scale) || !isfinite(rho) || radius < 0 || scale <= 0 || rho < 0) return NAN;
    double x = radius / scale;
    switch (profile) {
        case DM_NFW: return rho / (x * sq(1 + x));
        case DM_PLUMMER: return rho * pow(1 + sq(x), -2.5);
        case DM_HERNQUIST: return rho / (x * pow(1 + x, 3));
        case DM_BURKERT: return rho / ((1 + x) * (1 + sq(x)));
        case DM_EINASTO: return isfinite(alpha) && alpha > 0 ? rho * exp(2 / alpha * (1 - pow(x, alpha))) : NAN;
    }
    return NAN;
}

double dm_profile_mass(enum DmProfile profile, double radius, double scale, double rho, double alpha) {
    if (!isfinite(radius) || !isfinite(scale) || !isfinite(rho) || radius < 0 || scale <= 0 || rho < 0) return NAN;
    double x = radius / scale;
    double normalized_mass;
    switch (profile) {
        case DM_NFW:
            normalized_mass = x < 1e-4 ? sq(x) * (0.5 - x * (2.0 / 3 - 0.75 * x))
                                        : log1p(x) - x / (1 + x);
            break;
        case DM_PLUMMER: normalized_mass = pow(x / hypot(1, x), 3) / 3; break;
        case DM_HERNQUIST: normalized_mass = sq(x / (1 + x)) / 2; break;
        case DM_BURKERT:
            normalized_mass = x < 1e-3 ? x * sq(x) * (1.0 / 3 - x / 4)
                                        : (2 * log1p(x) + log1p(sq(x)) - 2 * atan(x)) / 4;
            break;
        case DM_EINASTO: {
            if (!isfinite(alpha) || alpha <= 0) return NAN;
            if (x == 0 || rho == 0) return 0;
            /* M = 4πrho_s r_s³ exp(2/α) (α/2)^(3/α) γ(3/α, 2x^α/α) / α. */
            double a = 3 / alpha, b = 2 / alpha, z = b * pow(x, alpha);
            if (z == 0) return 0;
            if (z < a + 1) {
                double term = 1 / a, sum = term;
                unsigned n = 1;
                while (n < 10000 && fabs(term) > fabs(sum) * 1e-15) {
                    term *= z / (a + n++);
                    sum += term;
                }
                normalized_mass = exp(b - z + 3 * log(x) - log(alpha)) * sum;
            } else {
                double fraction = 0;
                if (isfinite(z)) {
                    double edge = z + 1 - a, c = 1e300, d = 1 / edge;
                    fraction = d;
                    for (unsigned n = 1; n < 10000; ++n) {
                        double coefficient = (double)n * (a - n);
                        edge += 2;
                        d = edge + coefficient * d;
                        c = edge + coefficient / c;
                        if (fabs(d) < 1e-300) d = 1e-300;
                        if (fabs(c) < 1e-300) c = 1e-300;
                        d = 1 / d;
                        fraction *= c * d;
                        if (fabs(c * d - 1) < 1e-15) break;
                    }
                    fraction *= exp(a * log(z) - z - lgamma(a));
                }
                normalized_mass = exp(b - a * log(b) + lgamma(a) - log(alpha)) * (1 - fraction);
            }
            break;
        }
        default: return NAN;
    }
    return 4 * DM_PI * rho * scale * sq(scale) * normalized_mass;
}
